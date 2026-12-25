# Intent-Based Compliance Policy Project

A portfolio companion to the [ENTC 689 Cisco IOS compliance assistant](https://github.com/Bharathtammi/ENTC-689-Intent-Policy-Project). The original project demonstrates policy PDF extraction, rule normalization, deterministic configuration checks and AI-assisted review of ambiguous items.

## Run the offline web demo

Open `index.html` directly in a browser, or serve the directory locally:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`. No service, API key or npm installation is required. Load the included sample or a sanitized configuration; the browser evaluates two illustrative global-command checks and one manual-review control, then lets you download a JSON report. It does not run the full Python engine or upload configuration content.

```bash
node test_demo.js
```

The previous React experiment (`App.js`, `package-lock.json`, `utils.js`) is retained as historical code; it relied on an undocumented backend at localhost. The standalone demo is the supported entry point in this repository.

## Original project screenshots

![Compliance check report](Intent%20based%20results.jpg)

![Rule summary](Intent%20based%20outcomes.jpg)

The full PDF-to-report application and installation steps are in the linked ENTC repository. This demonstration is not a certification assessment; operational controls require human evidence and review.
