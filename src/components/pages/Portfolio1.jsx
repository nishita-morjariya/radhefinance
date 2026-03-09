import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Portfolio1() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [healthInsurance, setHealthInsurance] = useState([]);
  const [lifeInsurance, setLifeInsurance] = useState([]);
  const [bonds, setBonds] = useState([]);
  const [mutualFunds, setMutualFunds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!token) {
      navigate("/login");
      return;
    }

    if (!storedUser?.email) {
      console.error("User email missing");
      return;
    }

    setName(storedUser.name);
    const email = storedUser.email;

   const fetchData = async () => {
  try {
    const headers = { Authorization: `Bearer ${token}` };

    const [hiRes, bondRes, mfRes, lifeRes] = await Promise.all([
      fetch(`http://localhost:5000/api/healthinsurance/email/${email}`, { headers }),
      fetch(`http://localhost:5000/api/bonds/email/${email}`, { headers }),
      fetch(`http://localhost:5000/api/mutualfunds/my`, { headers }),
      fetch(`http://localhost:5000/api/lifeinsurance/email/${email}`, { headers }),
    ]);

    if (!hiRes.ok || !bondRes.ok || !mfRes.ok || !lifeRes.ok) {
      throw new Error("Failed to fetch data");
    }

    const hiData = await hiRes.json();
    const bondData = await bondRes.json();
    const mfData = await mfRes.json();
    const lifeData = await lifeRes.json();

    setHealthInsurance(Array.isArray(hiData) ? hiData : []);
    setBonds(Array.isArray(bondData) ? bondData : []);
    setMutualFunds(Array.isArray(mfData.mutualFunds) ? mfData.mutualFunds : []);
    setLifeInsurance(Array.isArray(lifeData) ? lifeData : []);

  } catch (error) {
    console.error("Portfolio fetch error:", error);
  } finally {
    setLoading(false);
  }
};
    fetchData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-xl font-semibold">
        Loading your portfolio...
      </div>
    );
  }

  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 p-8">

    {/* Top Bar */}
    <div className="flex justify-between items-center mb-10 bg-white/70 backdrop-blur-lg shadow-lg rounded-xl px-6 py-4 border border-gray-200">

      <h1 className="text-3xl font-bold text-gray-800">
        Welcome, <span className="text-indigo-600">{name}</span>
      </h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg shadow transition duration-300"
      >
        Logout
      </button>

    </div>

    {/* Portfolio Sections */}

    <Section title="Health Insurance">
      <InsuranceTable data={healthInsurance} />
    </Section>

    <Section title="Life Insurance">
      <LifeInsuranceTable data={lifeInsurance} />
    </Section>

    <Section title="Bonds">
      <BondTable data={bonds} />
    </Section>

    <Section title="Mutual Funds">
      <MutualFundTable data={mutualFunds} />
    </Section>

  </div>
);
}

/* ================= REUSABLE UI ================= */

function Section({ title, children }) {
  return (
    <div className="mb-10 bg-white/80 backdrop-blur-md shadow-xl rounded-xl p-6 border border-gray-200 hover:shadow-2xl transition duration-300">

      <h2 className="text-xl font-semibold text-gray-800 mb-5 border-b pb-2">
        {title}
      </h2>

      <div className="overflow-x-auto rounded-lg">
        {children}
      </div>

    </div>
  );
}

function Table({ children }) {
  return (
    <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden text-sm">
      {children}
    </table>
  );
}

function Th({ children }) {
  return (
    <th className="p-3 text-left bg-indigo-600 text-white font-medium">
      {children}
    </th>
  );
}

function Td({ children }) {
  return (
    <td className="p-3 border-b border-gray-200 text-gray-700">
      {children}
    </td>
  );
}
function EmptyRow({ colSpan, message }) {
  return (
    <tr className="hover:bg-indigo-50 transition duration-200">
      <td colSpan={colSpan} className="text-center p-4 text-gray-500">
        {message}
      </td>
    </tr>
  );
}

/* ================= TABLE COMPONENTS ================= */

function InsuranceTable({ data }) {
  return (
    <Table>
      <thead>
        <tr className="hover:bg-indigo-50 transition duration-200">
          <Th>Company</Th>
          <Th>Policy Name</Th>
          <Th>Policy Number</Th>
          <Th>Sum Insured</Th>
          <Th>Premium</Th>
          <Th>Start Date</Th>
          <Th>Tenure</Th>
          <Th>Renewal Date</Th>
          <Th>Payment Mode</Th>
          <Th>Family Members</Th>
          <Th>PAN Card</Th>
          <Th>Aadhar Card</Th>
          <Th>Cheque Copy</Th>
        </tr>
      </thead>

      <tbody>
        {data.length ? (
          data.map((hi) => (
            <tr key={hi._id}className="hover:bg-indigo-50 transition duration-200">
              <Td>{hi.companyName}</Td>
              <Td>{hi.policyName}</Td>
              <Td>{hi.policyNumber}</Td>
              <Td>₹{hi.sumInsurance}</Td>
              <Td>₹{hi.premiumAmount}</Td>

              <Td>
                {hi.startDate
                  ? new Date(hi.startDate).toLocaleDateString()
                  : "-"}
              </Td>

              <Td>{hi.tenuar || "-"}</Td>

              <Td>
                {hi.renewalDate
                  ? new Date(hi.renewalDate).toLocaleDateString()
                  : "-"}
              </Td>

              <Td>{hi.paymentMode || "-"}</Td>

              {/* Family Members */}
              <Td>
                {hi.familyMembers?.length ? (
                  hi.familyMembers.map((fm, index) => (
                    <div key={index}>
                      {fm.name} ({fm.relation})
                    </div>
                  ))
                ) : (
                  "None"
                )}
              </Td>

              {/* Documents */}
              <Td>
                {hi.documents?.panCard ? (
                  <a
                    href={hi.documents.panCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                ) : (
                  "-"
                )}
              </Td>

              <Td>
                {hi.documents?.aadharCard ? (
                  <a
                    href={hi.documents.aadharCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                ) : (
                  "-"
                )}
              </Td>

              <Td>
                {hi.documents?.chequeCopy ? (
                  <a
                    href={hi.documents.chequeCopy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                ) : (
                  "-"
                )}
              </Td>
            </tr>
          ))
        ) : (
          <EmptyRow colSpan={13} message="No health insurance found." />
        )}
      </tbody>
    </Table>
  );
}

function LifeInsuranceTable({ data }) {
  return (
    <Table>
      <thead>
        <tr className="hover:bg-indigo-50 transition duration-200">
          <Th>Company</Th>
          <Th>Policy Name</Th>
          <Th>Policy Number</Th>
          <Th>Sum Insured</Th>
          <Th>Premium</Th>
          <Th>Start Date</Th>
          <Th>Last Premium Date</Th>
          <Th>End Date</Th>
          <Th>Nominee Name</Th>
          <Th>Nominee Relation</Th>
          <Th>Payment Mode</Th>
          <Th>PAN Card</Th>
          <Th>Aadhar Card</Th>
          <Th>Cheque Copy</Th>
        </tr>
      </thead>

      <tbody>
        {data.length ? (
          data.map((li) => (
            <tr key={li._id} className="hover:bg-indigo-50 transition duration-200">
              <Td>{li.companyName}</Td>
              <Td>{li.policyName}</Td>
              <Td>{li.policyNumber}</Td>

              <Td>₹{li.sumInsurance}</Td>
              <Td>₹{li.premiumAmount}</Td>

              <Td>
                {li.startDate
                  ? new Date(li.startDate).toLocaleDateString()
                  : "-"}
              </Td>

              <Td>
                {li.lastPremiumDate
                  ? new Date(li.lastPremiumDate).toLocaleDateString()
                  : "-"}
              </Td>

              <Td>
                {li.endDate
                  ? new Date(li.endDate).toLocaleDateString()
                  : "-"}
              </Td>

              <Td>{li.nomineeName || "-"}</Td>
              <Td>{li.nomineeRelation || "-"}</Td>

              <Td>{li.paymentMode || "-"}</Td>

              {/* Documents */}

              <Td>
                {li.documents?.panCard ? (
                  <a
                    href={li.documents.panCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                ) : (
                  "-"
                )}
              </Td>

              <Td>
                {li.documents?.aadharCard ? (
                  <a
                    href={li.documents.aadharCard}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                ) : (
                  "-"
                )}
              </Td>

              <Td>
                {li.documents?.chequeCopy ? (
                  <a
                    href={li.documents.chequeCopy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline"
                  >
                    View
                  </a>
                ) : (
                  "-"
                )}
              </Td>
            </tr>
          ))
        ) : (
          <EmptyRow colSpan={14} message="Life insurance yet to start." />
        )}
      </tbody>
    </Table>
  );
}


function BondTable({ data }) {
  return (
    <Table>
      <thead>
        <tr className="hover:bg-indigo-50 transition duration-200">
          <Th>User Name</Th>
          <Th>Bond Name</Th>
          <Th>Issuer</Th>
          <Th>Face Value</Th>
          <Th>Interest Rate</Th>
          <Th>Purchase Date</Th>
          <Th>Maturity Date</Th>
          <Th>Quantity</Th>
          <Th>Payment Mode</Th>
        </tr>
      </thead>

      <tbody>
        {data.length ? (
          data.map((bond) => (
            <tr key={bond._id} className="hover:bg-indigo-50 transition duration-200">
              <Td>{bond.username}</Td>
              <Td>{bond.bondName}</Td>
              <Td>{bond.issuer}</Td>
              <Td>₹{bond.faceValue}</Td>
              <Td>{bond.interestRate}%</Td>
              <Td>
                {bond.purchaseDate
                  ? new Date(bond.purchaseDate).toLocaleDateString()
                  : "-"}
              </Td>
              <Td>
                {bond.maturityDate
                  ? new Date(bond.maturityDate).toLocaleDateString()
                  : "-"}
              </Td>
              <Td>{bond.quantity}</Td>
              <Td>{bond.paymentMode}</Td>
            </tr>
          ))
        ) : (
          <EmptyRow colSpan={9} message="No bonds found." />
        )}
      </tbody>
    </Table>
  );
}

function MutualFundTable({ data }) {
  return (
    <Table>
      <thead>
        <tr className="hover:bg-indigo-50 transition duration-200">
          <Th>Fund Name</Th>
          <Th>Fund Type</Th>
          <Th>SIP Amount</Th>
          <Th>SIP Date</Th>
          <Th>Start Date</Th>
          <Th>End Date</Th>
          <Th>Frequency</Th>
          <Th>Nominee Name</Th>
          <Th>Nominee Relation</Th>
          <Th>Nominee PAN</Th>
          <Th>Nominee DOB</Th>
        </tr>
      </thead>
      <tbody>
        {data.length ? (
          data.map((mf) => (
            <tr key={mf._id} className="hover:bg-indigo-50 transition duration-200">
              <Td>{mf.fundName}</Td>
              <Td>{mf.fundType}</Td>
              <Td>₹{mf.sipAmount}</Td>
              <Td>{mf.sipDate ? new Date(mf.sipDate).toLocaleDateString() : "-"}</Td>
              <Td>{mf.startDate ? new Date(mf.startDate).toLocaleDateString() : "-"}</Td>
              <Td>{mf.endDate ? new Date(mf.endDate).toLocaleDateString() : "-"}</Td>
              <Td>{mf.sipFrequency}</Td>
              <Td>{mf.nomineeName}</Td>
              <Td>{mf.nomineeRelation}</Td>
              <Td>{mf.nomineePan}</Td>
              <Td>{mf.nomineedob ? new Date(mf.nomineedob).toLocaleDateString() : "-"}</Td>
            </tr>
          ))
        ) : (
          <EmptyRow colSpan={11} message="No mutual funds found." />
        )}
      </tbody>
    </Table>
  );
}