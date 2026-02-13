import { useState } from "react";
import { useForm } from "@formspree/react";
import toast from "react-hot-toast";

interface DemoData {
  name: string;
  company: string;
  email: string;
  message: string;
}

const DEFAULT_DATA: DemoData = {
  name: "",
  company: "",
  email: "",
  message: "",
};

const Demo = () => {
  const [state, handleSubmit] = useForm(import.meta.env.VITE_FORMSPREE_ID);
  const [demos, setDemos] = useState<DemoData>({ ...DEFAULT_DATA });

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await handleSubmit(e);
    toast.success("Request sent successfully! We'll be in touch soon.", {
      duration: 5000,
      position: "top-center",
    });
    setDemos({ ...DEFAULT_DATA });
  };

  return (
    <section
      className="py-24 bg-surface-light border-t border-gray-100"
      id="demo"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-text-heading mb-4">
            Request a Demo
          </h2>
          <p className="text-gray-600">
            Fill out the form below and our team will be in touch shortly.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-1"
                  htmlFor="name"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                  id="name"
                  placeholder="John Doe"
                  type="text"
                  name="name"
                  value={demos.name}
                  onChange={(e) => setDemos({ ...demos, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-1"
                  htmlFor="company"
                >
                  Agency Name <span className="text-red-500">*</span>
                </label>
                <input
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                  id="company"
                  placeholder="Acme Inc."
                  type="text"
                  name="company"
                  value={demos.company}
                  onChange={(e) =>
                    setDemos({ ...demos, company: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="email"
              >
                Work Email <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                id="email"
                placeholder="john@company.com"
                type="email"
                name="email"
                value={demos.email}
                onChange={(e) => setDemos({ ...demos, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label
                className="block text-sm font-medium text-gray-700 mb-1"
                htmlFor="message"
              >
                Message (Optional)
              </label>
              <textarea
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-shadow"
                id="message"
                name="message"
                placeholder="Tell us about your needs..."
                value={demos.message}
                onChange={(e) =>
                  setDemos({ ...demos, message: e.target.value })
                }
                rows={4}
              ></textarea>
            </div>
            <button
              className={
                `w-full text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/30 transition-all transform hover:-translate-y-0.5 ` +
                (state.submitting
                  ? "bg-gray-400 cursor-wait"
                  : "bg-primary hover:bg-primary-dark")
              }
              type="submit"
              disabled={state.submitting}
            >
              {state.submitting ? "Sending..." : "Send Request"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Demo;
