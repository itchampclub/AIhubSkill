---
name: business-payback-reel
description: Create researched Thai videos about small-business cash flows and payback with unit economics, editable scenario calculations, real photography, and photoreal illustrative footage.
---

# Business Payback Reel

1. Open with a decision and an investment figure. Confirm location, equipment count, operating days and scope. Verify dated supplier prices, local rules and official definitions. Label assumptions and missing quotes explicitly. Keep an audit trail in a sources file.
2. Separate startup spending, working capital, sales price, delivered purchase cost, variable charges and fixed cash expenses. Include owner compensation or state its treatment. Show low/base/high cases plus one margin or rental stress case. Show cash per period and no payback when cash is nonpositive. Explain tax, financing and equipment replacement treatment. For irregular cash flows, accumulate the flows instead of dividing by a steady monthly figure.
3. Show a unit on every number. Use credited, licensed real photos where available. Mark photoreal inserts as illustrations. A generated image cannot establish actual site conditions or product compliance.
4. Read Thai figures with their units using a single Gemini 2.5 Flash TTS voice at natural speed. Time scene transitions to verified pauses. Render vertical video, add the watermark, and inspect image, audio, figures and credit.
5. Deliver the video with sources, assumptions and editable case inputs.

The example folder includes the coin-fuel case, transcript, six illustrated panels and licensed original photo. Run scripts/model.py with example/case.json for exact figures. Use scripts/narrate.py with the transcript and a destination WAV. Run scripts/render.py with case JSON, atlas image, real photo, narrated WAV, then destination MP4. Its scene labels and layout are written for the fuel example and should be adapted for other industries. Use Python with Pillow and NumPy, pango-view, FFmpeg and ffprobe. Set GEMINI_API_KEY in the environment for synthesis.
