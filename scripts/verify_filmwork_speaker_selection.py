"""Deterministic speaker selection tests; no model download required."""
import unittest
from types import SimpleNamespace
from filmwork_sample_speech import select_speaker, speech_fixture_lines, LINES, CONTACT_LINES

class SpeakerSelectionTests(unittest.TestCase):
    def setUp(self):
        self.multi = SimpleNamespace(num_speakers=10, speaker_id_map={'A': 2, 'B': 7}, default_speaker_id=3)
        self.single = SimpleNamespace(num_speakers=1, speaker_id_map={}, default_speaker_id=None)

    def test_default_multi(self):
        self.assertEqual(select_speaker(self.multi, None, 'A'), 3)
    def test_default_single(self):
        self.assertEqual(select_speaker(self.single, None, 'A'), 0)
    def test_named_roles(self):
        self.assertEqual(select_speaker(self.multi, 'A', 'A'), 2)
        self.assertEqual(select_speaker(self.multi, 'B', 'B'), 7)
    def test_numeric_string(self):
        self.assertEqual(select_speaker(self.multi, '9', 'B'), 9)
    def test_unknown_name(self):
        with self.assertRaises(ValueError): select_speaker(self.multi, 'missing', 'A')
    def test_out_of_range(self):
        for value in ('-1', '10'):
            with self.subTest(value=value), self.assertRaises(ValueError):
                select_speaker(self.multi, value, 'A')
    def test_single_rejects_other_id(self):
        with self.assertRaises(ValueError): select_speaker(self.single, '1', 'B')
    def test_invalid_count(self):
        with self.assertRaises(ValueError): select_speaker(SimpleNamespace(num_speakers=0), None, 'A')
    def test_invalid_default(self):
        self.multi.default_speaker_id = 10
        with self.assertRaises(ValueError): select_speaker(self.multi, None, 'A')

class SpeechFixtureTests(unittest.TestCase):
    def test_preserve_film_windows(self):
        self.assertEqual(speech_fixture_lines(),LINES)
        self.assertEqual(speech_fixture_lines(CONTACT_LINES),CONTACT_LINES)
        self.assertEqual([x[:3] for x in CONTACT_LINES],[x[:3] for x in LINES])
        self.assertTrue(all(x[3]!=y[3] for x,y in zip(CONTACT_LINES,LINES)))
    def test_reject_wrong_window_role_and_text(self):
        for first in [('B',0,2.5,'Hei'),('A',0,2.4,'Hei'),('A',0,2.5,' ')]:
            with self.subTest(first=first),self.assertRaises(ValueError):
                speech_fixture_lines([first,*CONTACT_LINES[1:]])
        with self.assertRaises(ValueError):
            speech_fixture_lines(CONTACT_LINES[:-1])

if __name__ == '__main__':
    unittest.main()
