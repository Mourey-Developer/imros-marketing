import {
  FolderOpen,
  FactCheck,
  BarChart,
  Visibility,
} from "@mui/icons-material";

const Problem = () => {
  return (
    <section className="py-24 bg-background-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-display font-bold text-text-heading mb-4">
            Managing Operations Shouldn’t Be This Hard
          </h2>
          <p className="text-lg text-gray-500">
            Modern recruitment agencies are juggling applicants, compliance,
            finance, and welfare — often across disconnected tools.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center text-red-500">
              <FolderOpen fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Scattered Applicant Records
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Critical applicant details live in emails, spreadsheets, and
                different departments.
              </p>
            </div>
          </div>
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center text-orange-500">
              <FactCheck fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Manual Process Monitoring
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Staff spend hours updating statuses instead of moving applicants
                forward.
              </p>
            </div>
          </div>
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-yellow-50 rounded-lg flex items-center justify-center text-yellow-600">
              <BarChart fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Slow Decision-Making
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Reports take too long, making it harder to react to issues
                quickly.
              </p>
            </div>
          </div>
          <div className="bg-surface-light p-8 rounded-lg border border-gray-100 hover:shadow-soft transition-shadow flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center text-gray-500">
              <Visibility fontSize="large" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Lack of Real-Time Oversight
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Leadership has no clear view of deployments, compliance, and
                welfare cases.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
