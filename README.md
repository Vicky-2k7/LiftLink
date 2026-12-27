# LiftLink

Evaluate a fictional station graph with directed links. Breadth-first search skips stairs and closed assets. Simulate a local staff closure with 15-minute expiry. No live station data or certified routing.

[Open the demo](https://liftlink-vicky2k7.vercel.app)

## Run locally

From the repository root, run `python -m http.server 8000` and open the printed address. Use Python 3 and Node 24 for the relevant commands. Vercel dev requires Vercel authentication. No secrets belong in source control.

## Data and limits

The examples are fictional. Save on device uses IndexedDB. Restore recalculates the inputs. Delete saved records on shared machines. No cross-device account sync. 

## Browser checks

Install Python Playwright, run `python -m playwright install chromium`, then `python test.py`. To use another Chromium binary, set CHROME. The test exercises the local core at 375 and 1280 pixels. External services require separate testing.
