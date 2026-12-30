import unittest,base64
from server import payload,decode

class VideoTest(unittest.TestCase):
    def test_request(self):
        obj=dict(prompt='Sailboat at dawn',seconds=6,aspect='16:9',confirmed=True)
        self.assertEqual(payload(obj)['response_format']['duration'],'6s')
        for field,bad in [('seconds',16),('prompt',' '),('aspect','1:1'),('confirmed',False)]:
            with self.assertRaises(ValueError):
                payload({**obj,field:bad})
    def test_response(self):
        part=dict(type='video',mime_type='video/mp4',data=base64.b64encode(b'clip').decode())
        self.assertEqual(decode(dict(steps=[dict(type='model_output',content=[part])])),b'clip')
        with self.assertRaises(RuntimeError):
            decode(dict(steps=[dict(type='user_input',content=[part])]))
if __name__=='__main__':
    unittest.main()
