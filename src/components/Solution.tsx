import { Assignment, TaskAlt, Analytics } from "@mui/icons-material";

const Solution = () => {
  return (
    <section className="py-24 bg-lavender-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            The Solution
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-text-heading mb-6">
            Centralize and Move Applicants Faster
          </h3>
          <p className="text-lg text-gray-600">
            iMROS unifies applicant management, compliance tracking, finance
            coordination, and reporting into one streamlined platform — so your
            team can focus on deployments, not paperwork.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-surface-light p-8 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
            <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
              <Assignment fontSize="large" />
            </div>
            <h4 className="text-xl font-bold text-text-heading mb-3">
              Unified Applicant Command Center
            </h4>
            <p className="text-gray-500 leading-relaxed">
              Track every applicant — from application to deployment — in one
              real-time dashboard. No spreadsheets. No guessing.
            </p>
          </div>
          <div className="bg-surface-light p-8 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
            <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
              <TaskAlt fontSize="large" />
            </div>
            <h4 className="text-xl font-bold text-text-heading mb-3">
              Automated Workflow & Compliance Tracking
            </h4>
            <p className="text-gray-500 leading-relaxed">
              Automatically monitor document completion, deployment stages,
              welfare cases, and internal approvals — with smart alerts and
              status updates.
            </p>
          </div>
          <div className="bg-surface-light p-8 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
            <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
              <Analytics fontSize="large" />
            </div>
            <h4 className="text-xl font-bold text-text-heading mb-3">
              Real-Time Reports & Operational Insights
            </h4>
            <p className="text-gray-500 leading-relaxed">
              Instantly generate reports on active applicants, deployment
              status, compliance, finance coordination, and performance metrics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solution;
