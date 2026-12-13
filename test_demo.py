import unittest
import threading
import urllib.request
from http.server import ThreadingHTTPServer
from demo import run
from app import Handler

class DemoTests(unittest.TestCase):
    def test_scenarios(self):
        self.assertFalse(run('complete')['review_required'])
        self.assertTrue(run('missing')['review_required'])
        self.assertIn('[EMAIL]', run('complete')['redacted_document'])

    def test_invalid(self):
        with self.assertRaises(ValueError):
            run("unknown")

    def test_local_file_interface_and_script_are_served(self):
        server = ThreadingHTTPServer(('127.0.0.1', 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            base = f'http://127.0.0.1:{server.server_port}'
            with urllib.request.urlopen(base) as response:
                self.assertIn(b'id="local-file-form"', response.read())
            with urllib.request.urlopen(base + '/document_parser.js') as response:
                self.assertIn(b'parseSyntheticText', response.read())
        finally:
            server.shutdown()
            server.server_close()
            thread.join()

if __name__ == "__main__": unittest.main()
