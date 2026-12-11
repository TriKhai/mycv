import Home from "./pages/Home";
import Resume from "./components/Resume";
import { TranscriptSheet } from "./components/Transcript";
import LangProvider from "./i18n/LangProvider";
import { PrintSelectionProvider } from "./print/PrintSelectionProvider";

// `?print` shows only the resume layout on screen (used by `npm run pdf`).
// Add `&lang=vi` for the Vietnamese version.
const params = new URLSearchParams(window.location.search);
const printOnly = params.has("print");
// `?transcript` shows only the transcript (used by `npm run pdf` for the transcript PDFs).
const transcriptOnly = params.has("transcript");

export default function App() {
  return (
    <LangProvider>
      <PrintSelectionProvider fixed={printOnly}>
        {transcriptOnly ? (
          <div className="print-only-view">
            <TranscriptSheet print />
          </div>
        ) : printOnly ? (
          <div className="print-only-view">
            <Resume />
          </div>
        ) : (
          <>
            <div className="screen-only">
              <Home />
            </div>
            <div className="print-only">
              <Resume />
            </div>
          </>
        )}
      </PrintSelectionProvider>
    </LangProvider>
  );
}
