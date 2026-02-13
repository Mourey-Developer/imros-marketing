import {
  FolderOpen,
  FactCheck,
  BarChart,
  Visibility,
  SyncProblem,
  MoneyOff,
} from "@mui/icons-material";

const Problem = () => {
  return (
    <section className="py-24 bg-background-light">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-text-heading mb-4">
            Managing Operations Shouldn't Be This Hard
          </h2>
          <p className="text-lg text-gray-500">
            Without a unified system, agencies struggle with fragmented
            processes, compliance risks, and zero real-time visibility.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-red-500">
              <FolderOpen fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Applicant Self-Service or Tracking
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                OFWs can't encode or track their own information, forcing staff
                to manually handle every update and inquiry.
              </p>
            </div>
          </div>
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500">
              <FactCheck fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Blind Recruitment Progress Monitoring
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                No real-time view of where each applicant stands — document
                completion, screening status, and deployment readiness are all
                tracked manually.
              </p>
            </div>
          </div>
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center text-yellow-600">
              <Visibility fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No Deployed Worker Oversight
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Once workers are deployed, tracking their welfare and status
                falls through the cracks without a centralized monitoring
                system.
              </p>
            </div>
          </div>
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-500">
              <MoneyOff fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Disorganized Finance & FRA Records
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Collections, billings, and Foreign Recruitment Agency records
                are scattered — making audits stressful and error-prone.
              </p>
            </div>
          </div>
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-500">
              <SyncProblem fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Outdated Systems & DMW Compliance Gaps
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Legacy tools don't keep up with evolving DMW standards, leaving
                agencies exposed to compliance violations.
              </p>
            </div>
          </div>
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500">
              <BarChart fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Data Security & Privacy Risks
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Sensitive applicant and worker data stored in unsecured local
                systems puts the agency at risk of breaches and non-compliance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
