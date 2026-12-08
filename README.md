# AI Engineering Revision

108 existing AI Engineering questions, including multiple-answer MCQs and true/false questions.

## Run locally

Install **Node.js 20 or newer**, then:

```sh
git clone https://github.com/harryoshea20107680/AI_Engineering_Revision.git
cd AI_Engineering_Revision
npm start
```

Open **http://127.0.0.1:3000**. Stop the server with Ctrl+C. No npm install is required. To use a different port, run `PORT=3001 npm start`.

## Study modes

- Practice: select a topic, question count and all/unseen/missed questions. Immediate answers and explanations.
- Mock exam: 30 random questions, 45 minutes, deferred feedback and review.
- Study notes: compact, searchable exam notes covering all 11 topics; [read the Markdown directly](public/study-notes.md).
- Progress: saved locally in the browser.

Multiple-choice questions may have more than one correct answer. Practice scoring awards equal shares for correct selections and deducts equal shares for incorrect selections, floored at zero per question. Question 4 is averaged across its two parts to fit the 30-mark mock. Actual exam weights are unknown.

The original Markdown bank and question 4 plot are included. No new questions were generated. No internet is required after download.
