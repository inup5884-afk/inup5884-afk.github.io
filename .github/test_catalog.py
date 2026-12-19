import base64
import json
import unittest
from unittest.mock import patch
import catalog as c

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
