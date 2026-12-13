# FilmWork neural dialogue pilot

The existing offline eSpeak fixture remains the default, with no network use. The separate neural CI job installs Piper 1.9.0 (GPL-3.0-or-later) and obtains the Norwegian talesyntese model from a pinned revision of rhasspy/piper-voices. The model repository is MIT-labelled, its model card identifies a CC0 dataset, and the current model has one speaker. The job checks the published file digests. The engine and weights are not bundled in the application.

For an already installed local Piper environment:
```sh
FILMWORK_SPEECH_ENGINE=piper FILMWORK_PIPER_MODEL=/path/to/no_NO-talesyntese-medium.onnx python scripts/filmwork_sample_speech.py
```
The adjacent .onnx.json configuration must also be present. Optional FILMWORK_PIPER_MODEL_A and FILMWORK_PIPER_MODEL_B select separate local models; otherwise both roles use the same single-speaker model at different speeds. No silent fallback to eSpeak. No voice cloning. The manifest identifies engine, model SHA-256, whether the two models differ, and any time compression used. The resulting WAV tracks can be imported into the existing FilmWork cinema room.

Sources: https://huggingface.co/rhasspy/piper-voices/blob/6b9cfaa/no/no_NO/talesyntese/medium/MODEL_CARD and https://pypi.org/project/piper-tts/1.9.0/. Technical audio verification is not a listening test or a guarantee of natural pronunciation.
