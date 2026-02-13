import {
  Assignment,
  Update,
  PersonSearch,
  FlightTakeoff,
  AccountBalance,
  Handshake,
  CloudDone,
} from "@mui/icons-material";

const Solution = () => {
  const features = [
    {
      icon: <Update fontSize="large" />,
      title: "Regular System Update Versions",
      description:
        "Ensures continuous alignment with the latest industry best practices and DMW standards.",
    },
    {
      icon: <PersonSearch fontSize="large" />,
      title: "OFW Access",
      description:
        "Allows applicants to directly encode, track, and update their information.",
    },
    {
      icon: <Assignment fontSize="large" />,
      title: "On-Process Applicant Monitoring",
      description:
        "Provides real-time tracking of recruitment progress and document completion.",
    },
    {
      icon: <FlightTakeoff fontSize="large" />,
      title: "Deployed Worker Monitoring",
      description:
        "Monitors the welfare and deployment status of active workers.",
    },
    {
      icon: <AccountBalance fontSize="large" />,
      title: "Finance Monitoring",
      description:
        "Tracks collections, billings, and other financial transactions with audit-ready reporting.",
    },
    {
      icon: <Handshake fontSize="large" />,
      title: "FRA Monitoring",
      description:
        "Manages documentation, communication, and activity records with Foreign Recruitment Agencies.",
    },
    {
      icon: <CloudDone fontSize="large" />,
      title: "Secure Cloud Hosting & Data Privacy Compliance",
      description:
        "Guarantees data integrity and protection under data privacy laws.",
    },
  ];

  return (
    <section className="py-24 bg-lavender-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
            The Solution
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-text-heading mb-6">
            Everything Your Agency Needs — In One System
          </h3>
          <p className="text-lg text-gray-600">
            iMROS gives you full operational visibility — from applicant
            screening to deployment monitoring, finance tracking, and DMW
            compliance — all in a secure, cloud-based platform.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-surface-light p-8 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 text-primary">
                {feature.icon}
              </div>
              <h4 className="text-xl font-bold text-text-heading mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Solution;
