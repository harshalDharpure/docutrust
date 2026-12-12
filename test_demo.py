import unittest
from demo import run

class DemoTests(unittest.TestCase):
    def test_scenarios(self):
        self.assertFalse(run('complete')['review_required'])
        self.assertTrue(run('missing')['review_required'])
        self.assertIn('[EMAIL]', run('complete')['redacted_document'])

    def test_invalid(self):
        with self.assertRaises(ValueError):
            run("unknown")

if __name__ == "__main__": unittest.main()
