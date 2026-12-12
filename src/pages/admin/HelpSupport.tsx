
import { useState } from "react";
import {
  CircleHelp,
  Mail,
  Phone,
  Package,
  ShoppingBag,
  RotateCcw,
  ChevronDown,
  MessageCircle,
} from "lucide-react";

const faqs = [
  {
    question: "How can I add a new product?",
    answer:
      "Open Products from the sidebar, select Add Product, enter the product details and submit the form.",
  },
  {
    question: "How can I manage orders?",
    answer:
      "Open Orders to view customer orders. You can check order details and update their status.",
  },
  {
    question: "How can I manage inventory?",
    answer:
      "Open Inventory to view stock quantities and manage available product inventory.",
  },
  {
    question: "How can I process returns?",
    answer:
      "Open Returns from the sidebar to review return requests and update their status.",
  },
  {
    question: "How can I feature a product?",
    answer:
      "Open Featured Products and use the available control to mark a product as featured.",
  },
];

export default function HelpSupport() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-[#202020]">
          Help & Support
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Find answers and get assistance with your KISZARA admin panel.
        </p>
      </div>

      <div className="rounded-xl bg-[#202020] p-8 text-white">
        <CircleHelp size={36} className="mb-4 text-[#A66D70]" />
        <h2 className="text-2xl font-semibold">
          How can we help you?
        </h2>
        <p className="mt-2 text-sm text-gray-300">
          Browse common questions or contact the support team.
        </p>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-[#202020]">
          Quick Help
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Products", icon: Package },
            { title: "Orders", icon: ShoppingBag },
            { title: "Inventory", icon: Package },
            { title: "Returns", icon: RotateCcw },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 bg-white p-5"
            >
              <item.icon className="mb-3 text-[#A66D70]" size={24} />
              <h3 className="font-medium text-[#202020]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-gray-500">
                Manage your {item.title.toLowerCase()}.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-semibold text-[#202020]">
          Frequently Asked Questions
        </h2>

        <div className="divide-y divide-gray-100">
          {faqs.map((faq, index) => (
            <div key={faq.question} className="py-4">
              <button
                type="button"
                onClick={() =>
                  setOpenFaq(openFaq === index ? null : index)
                }
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="text-sm font-medium text-[#202020]">
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 transition-transform ${
                    openFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {openFaq === index && (
                <p className="mt-3 pr-8 text-sm leading-6 text-gray-500">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-5 text-lg font-semibold text-[#202020]">
          Contact Support
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-center gap-4 rounded-lg bg-gray-50 p-4">
            <Mail className="text-[#A66D70]" size={24} />
            <div>
              <p className="text-sm font-medium">Email Support</p>
              <p className="text-xs text-gray-500">
                Contact your store administrator.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-lg bg-gray-50 p-4">
            <Phone className="text-[#A66D70]" size={24} />
            <div>
              <p className="text-sm font-medium">Phone Support</p>
              <p className="text-xs text-gray-500">
                Contact your assigned support team.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#A66D70]/20 bg-[#A66D70]/5 p-4">
          <MessageCircle className="mt-1 shrink-0 text-[#A66D70]" />
          <p className="text-sm text-gray-600">
            Support contact details can be configured when official
            support information is provided.
          </p>
        </div>
      </section>
    </div>
  );
}
