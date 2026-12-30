import base64
import json
import unittest
from unittest.mock import patch
import catalog as c
import release_info as r

HEAD = '<meta name="viewport" content="width=device-width, initial-scale=1"><title>たのしい英語</title><button>start</button>'


class CatalogTests(unittest.TestCase):
    def test_paths(self):
        for name in ('transfer.html','index.html','test/example/motions.html','preview/index.html',
                     'private/notes/index.html','test/admin/index.html','_hidden/index.html'):
            self.assertEqual(c.routes(name), [])
        self.assertEqual(c.routes('test/new-game/index.html'), ['/test/new-game/'])
        self.assertEqual(c.routes('apps/puzzle.html'), ['/apps/puzzle.html'])
        self.assertEqual(c.routes('town/index.html'), ['/town/'])
        self.assertEqual(c.routes('index.html', True), ['/'])

    def test_public_sites(self):
        def repo(name, hidden=False):
            return dict(name=name,owner={'login':c.OWNER},private=hidden,has_pages=True,
                        fork=False,default_branch='main')
        def api(url):
            if url.startswith('users/'):
                return [repo(c.HOME),repo('new-game'),repo('secret', True),repo('neko-quiz-play')]
            self.assertNotIn('secret', url)
            self.assertNotIn('neko-quiz-play', url)
            files = ['index.html']
            if c.HOME in url:
                files += ['test/castle/index.html','test/word-bomb/index.html','transfer.html']
            return {'tree':[dict(path=f, type='blob') for f in files]}
        with patch.object(c,'gh',side_effect=api):
            self.assertEqual(c.discover(), {'/new-game/','/test/castle/'})

    def test_metadata(self):
        html = HEAD + '<link rel="apple-touch-icon" href="icon.png"><meta name="description" content="単語で対戦"><meta name="hidamari:version" content="v1.2.0">'
        first = c.parse('/a/', html, '2026-01-01')
        self.assertEqual([first[k] for k in ('title','category','description','icon','version')],
                         ['たのしい英語','study','単語で対戦','/a/icon.png','1.2.0'])
        second = c.parse('/a/',html,'2026-02-01')
        self.assertEqual(c.merge([first],[second,second]), [first])
        self.assertEqual(c.merge([first],[None]), [])
        new = c.parse('/b/',HEAD + '<link rel="icon" href="https://example.org/i.png"><meta name="hidamari:category" content="play">','2026-02-01')
        self.assertEqual((new['category'],new['icon']),('play',''))
        self.assertNotEqual(first['id'],new['id'])

    def test_game_listing(self):
        def entry(path, flag=''):
            meta = f'<meta name="hidamari:game" content="{flag}">'
            return c.parse(path, HEAD + meta, '2026-12-30')['game']
        self.assertFalse(entry('/notebook/'))
        self.assertTrue(entry('/learn/', 'true'))
        self.assertTrue(entry('/cat-run-play/'))
        self.assertFalse(entry('/cat-run-play/', 'false'))

    def test_visibility(self):
        for extra in ['<meta name="hidamari:listing" content="off">','<meta name="robots" content="noindex">',
                      '<input type=password>','<meta http-equiv="refresh" content="0;url=/elsewhere">']:
            self.assertIsNone(c.parse('/a/', HEAD + extra,'2026-02-01'))
        self.assertIsNone(c.parse('/a/', HEAD.replace('device-width','1200'),'2026-02-01'))

    def test_bundled_game(self):
        lead = HEAD.split('<button>')[0]
        html = lead + '<style>@font-face{src:url(data:font/woff2;base64,' + 'A'*250000
        self.assertEqual(c.parse('/test/song/', html,'2026-02-01')['category'], 'study')
        mobile = lead + '<meta name="robots" content="noindex"><meta name="apple-mobile-web-app-capable" content="yes"><canvas>'
        self.assertIsNotNone(c.parse('/test/song/',mobile,'2026-02-01'))
        self.assertIsNone(c.parse('/test/song/',mobile + '<meta name="hidamari:listing" content="off">','2026-02-01'))

    def test_publish_order(self):
        app = c.parse('/abc/',HEAD,'2026-02-01')
        old = {'sha':'abc','content':base64.b64encode(b'{"apps":[]}').decode()}
        with patch.object(c,'discover',return_value={'/abc/'}), patch.object(c,'check',return_value=app), \
             patch.object(c,'gh',return_value=old) as gh, patch.object(c,'register') as register, \
             patch.dict(c.os.environ,{'GITHUB_EVENT_NAME':'schedule'}), patch('builtins.print'):
            register.side_effect = RuntimeError()
            with self.assertRaises(RuntimeError):
                c.main()
            self.assertEqual(gh.call_count,1)
            register.side_effect = None
            c.main()
            self.assertEqual(json.loads(base64.b64decode(gh.call_args.args[1]['content']))['apps'],[app])


class ReleaseTests(unittest.TestCase):
    def test_catalog_generation_changes_only_on_publication(self):
        prior = dict(schema=1, apps=[], releases={})
        first = c.next_catalog(prior, [], {})
        self.assertEqual(first['generation'], 1)
        self.assertIsNone(c.next_catalog(first, [], {}))
        apps = [{'id':'app'}]
        added = c.next_catalog(first, apps, {'app':{'version':'1'}})
        updated = c.next_catalog(added, apps, {'app':{'version':'2'}})
        removed = c.next_catalog(updated, [], {})
        self.assertEqual([v['generation'] for v in (added,updated,removed)], [2,3,4])
        self.assertIsNone(c.next_catalog(removed, [], {}))

    def test_versions_from_published_files(self):
        for key, html, meta, readme, expected in [
                ('study', '', {'version':'2.11.7'}, '', '2.11.7'),
                ('dash', '', {'version':'0.19.0'}, '', '0.19.0'),
                ('books', '', None, '## Ver. 1.15.0\n## Ver. 1.9.0', '1.15.0'),
                ('mystery', '', None, '## Ver. 2.4.0　更新', '2.4.0'),
                ('jump', '<link href="ui.css?v=8.1"><script src="game.js?v=8.1"></script>',
                 None, '[ゲームを開く](/test/word-jump/?v=8)', '8.1'),
                ('quiz', '<small>ひだまりクイズ対決　Ver. 2.9.1</small>', None, '', '2.9.1'),
                ('run', '<title>CAT RUN 3D v0.8.1</title>', None, '', '0.8.1'),
                ('walk', '<title>港町のねこ散歩 v0.3.6</title>', None, '', '0.3.6'),
                ('types', 'const RELEASES=[{version:"2.8.0",date:"2026-12-19"}]', None, '', '2.8.0'),
                ('night', '<meta name="hidamari:version" content="1.1.0">', None, '', '1.1.0'),
                ('bell', 'License Version 1.1; three.metadata.version=4.7', None, '', None),
                ('bomb', '<script src="game.js?v=342da24f1"></script>', None, '', None)]:
            with self.subTest(key=key):
                self.assertEqual(r.extract(key,html,meta,readme), expected)

    def test_shared_repository_and_same_day(self):
        paths = {'study':'/lab/','dash':'/lab/neko-dash/'}
        tree = {'lab':{'index.html':'a','app.js':'b','neko-dash/index.html':'c','neko-dash/main.js':'d'}}
        def sync(old, now):
            def api(path):
                return [{'commit':{'committer':{'date':now}}}]
            return r.sync_versions(paths,tree,old,c.OWNER,c.HOME,api)
        with patch.object(r,'read_live',return_value=HEAD) as fetch, patch('builtins.print'):
            first = sync({}, '2026-12-19T15:05:01Z')
            self.assertEqual(first['study']['day'],'2026-12-20')
            self.assertEqual(first['dash']['version'],None)
            self.assertEqual(sync(first, '2026-12-19T15:16:33Z'), first)
            self.assertEqual(fetch.call_count,2)
            tree['lab']['neko-dash/main.js'] = 'e'
            changed = sync(first, '2026-12-19T15:45:30Z')
            self.assertEqual(changed['study'],first['study'])
            self.assertGreater(changed['dash']['updated'], first['dash']['updated'])
            self.assertEqual(fetch.call_count,3)
            tree['lab']['app.js'] = 'f'
            fetch.side_effect = ValueError('still deploying')
            self.assertEqual(sync(changed,'2026-12-19T15:55:00Z'), changed)

    def test_version_only_refresh_does_not_register_or_relist(self):
        previous = {'schema':1, 'apps':[], 'releases':{}}
        info = {'sha':'abc','content':base64.b64encode(json.dumps(previous).encode()).decode()}
        with patch.object(c,'discover',return_value=set()),patch.object(c,'gh',return_value=info) as gh, \
             patch.object(c,'register') as register,patch.object(c,'sync_versions',return_value={'study':{'version':'3'}}), \
             patch.dict(c.os.environ,{'GITHUB_EVENT_NAME':'page_build'}),patch('builtins.print'):
            c.main()
            register.assert_not_called()
            result = json.loads(base64.b64decode(gh.call_args.args[1]['content']))
            self.assertEqual(result['apps'],[])
            self.assertEqual(result['releases']['study']['version'],'3')
