import { useMemo } from "react";
import {
  CreditCard,
  CheckCircle,
  Clock,
  Wallet,
  CalendarDays,
  Percent,
  CarFront,
  Fuel,
  Gauge,
  Download,
  ArrowRight,
} from "lucide-react";
import "./LoansPage.css";

const loan = {
  carName: "Toyota Fortuner",
  price: 4200000,
  loanAmount: 3400000,
  interestRate: 8.5,
  emi: 69832,
  duration: 60,
  paidEmis: 12,
  nextDue: "10 Oct 2026",
  year: 2024,
  fuel: "Diesel",
  transmission: "Automatic",
  image:
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
};

const money = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

export default function LoansPage() {
  const details = useMemo(() => {
    const totalEmis = loan.duration;
    const remainingEmis = totalEmis - loan.paidEmis;
    const paidAmount = loan.emi * loan.paidEmis;
    const remainingAmount = loan.emi * remainingEmis;
    const progress = (loan.paidEmis / totalEmis) * 100;

    return {
      totalEmis,
      remainingEmis,
      paidAmount,
      remainingAmount,
      progress,
    };
  }, []);

  const schedule = Array.from({ length: 6 }, (_, index) => {
    const month = loan.paidEmis + index + 1;
    const date = new Date();
    date.setMonth(date.getMonth() + index + 1);

    return {
      month,
      dueDate: date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      amount: loan.emi,
      status: index === 0 ? "Upcoming" : "Scheduled",
    };
  });

  return (
    <div className="loans-page">
      <div className="loans-heading">
        <div>
          <h1>My Loans</h1>
          <p>Track and manage your car loans.</p>
        </div>
      </div>

      <div className="loan-stats">
        <StatCard
          icon={<CreditCard />}
          value="1"
          label="Active Loan"
          color="blue"
        />
        <StatCard
          icon={<CheckCircle />}
          value={loan.paidEmis}
          label="EMIs Paid"
          color="green"
        />
        <StatCard
          icon={<Clock />}
          value={details.remainingEmis}
          label="EMIs Remaining"
          color="orange"
        />
        <StatCard
          icon={<Wallet />}
          value={money(details.remainingAmount)}
          label="Remaining Amount"
          color="red"
        />
      </div>

      <section className="loan-card">
        <div className="loan-main">
          <img
            className="loan-car-image"
            src={loan.image}
            alt={loan.carName}
          />

          <div className="loan-car-info">
            <span className="active-badge">Active Loan</span>
            <h2>{loan.carName}</h2>
            <h3>{money(loan.price)}</h3>

            <div className="car-specs">
              <span><CalendarDays size={16} /> {loan.year} Year</span>
              <span><Fuel size={16} /> {loan.fuel}</span>
              <span><Gauge size={16} /> {loan.transmission}</span>
            </div>
          </div>

          <div className="loan-progress">
            <div className="progress-heading">
              <strong>Loan Progress</strong>
              <span>{Math.round(details.progress)}% Completed</span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${details.progress}%` }}
              />
            </div>

            <div className="progress-detail">
              <span>
                Total Loan Amount
                <strong>{money(loan.loanAmount)}</strong>
              </span>
              <span>
                Remaining Amount
                <strong>{money(details.remainingAmount)}</strong>
              </span>
              <span>
                Amount Paid (EMI total)
                <strong>{money(details.paidAmount)}</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="loan-facts">
          <div>
            <Percent />
            <span>Interest Rate<strong>{loan.interestRate}% per year</strong></span>
          </div>
          <div>
            <CalendarDays />
            <span>Loan Duration<strong>{loan.duration} Months</strong></span>
          </div>
          <div>
            <CheckCircle />
            <span>EMIs Paid<strong>{loan.paidEmis} / {loan.duration}</strong></span>
          </div>
          <div>
            <Clock />
            <span>Next EMI Due<strong>{loan.nextDue}</strong></span>
          </div>
        </div>

        <div className="loan-footer">
          <span>Monthly EMI: <strong>{money(loan.emi)}</strong></span>
          <button
            className="details-button"
            onClick={() => window.print()}
          >
            View / Print Details <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <div className="loan-bottom-grid">
        <section className="loan-panel">
          <div className="panel-heading">
            <div>
              <h2>EMI Payment Schedule</h2>
              <p>Upcoming EMI payments</p>
            </div>
            <button
              className="download-button"
              onClick={() => window.print()}
              aria-label="Print EMI schedule"
            >
              <Download size={17} />
            </button>
          </div>

          <div className="table-scroll">
            <table className="emi-table">
              <thead>
                <tr>
                  <th>Month</th>
                  <th>Due Date</th>
                  <th>EMI Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((item) => (
                  <tr key={item.month}>
                    <td>{item.month}</td>
                    <td>{item.dueDate}</td>
                    <td>{money(item.amount)}</td>
                    <td>
                      <span className="schedule-status">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="loan-panel breakdown-panel">
          <h2>Loan Breakdown</h2>
          <div
            className="loan-donut"
            style={{
              "--paid": `${details.progress}%`,
            }}
          >
            <div className="donut-center">
              <strong>{money(loan.loanAmount)}</strong>
              <span>Loan Amount</span>
            </div>
          </div>

          <div className="breakdown-legend">
            <p>
              <span className="legend-dot paid-dot" />
              Amount Paid
              <strong>{money(details.paidAmount)}</strong>
            </p>
            <p>
              <span className="legend-dot remaining-dot" />
              Remaining EMI Total
              <strong>{money(details.remainingAmount)}</strong>
            </p>
          </div>

          <div className="loan-info">
            <h3>Loan Info</h3>
            <p>Loan Name <strong>{loan.carName}</strong></p>
            <p>Loan Type <strong>Car Loan</strong></p>
            <p>Status <strong>Active</strong></p>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ icon, value, label, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div className="stat-copy">
        <strong>{value}</strong>
        <span>{label}</span>
      </div>
    </div>
  );
}