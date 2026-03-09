import React, { useEffect, useState } from "react";

export default function Dashboard() {

  const [totalUsers, setTotalUsers] = useState(0);
  const [totalMutualFunds, setTotalMutualFunds] = useState(0);
  const [totalLifeInsurance, setTotalLifeInsurance] = useState(0);
  const [totalHealthInsurance, setTotalHealthInsurance] = useState(0);
  const [totalBond, setTotalBond] = useState(0);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const fetchDashboardData = async () => {

      try {

        const token = localStorage.getItem("token");

        const [usersRes, mutualFundsRes, lifeInsuranceRes, healthInsuranceRes, bondRes] = await Promise.all([

          fetch("http://localhost:5000/api/user/total-users", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          fetch("http://localhost:5000/api/mutualfunds/total-mutualfunds", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          fetch("http://localhost:5000/api/lifeinsurance/total-lifeinsurance", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),

          fetch("http://localhost:5000/api/healthinsurance/total-healthinsurance", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),
          
          fetch("http://localhost:5000/api/bonds/total-bonds", {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }),


        ]);

        const usersData = await usersRes.json();
        const mutualFundsData = await mutualFundsRes.json();
        const lifeInsuranceData = await lifeInsuranceRes.json();
        const healthInsuranceData = await healthInsuranceRes.json();
        const bondData = await bondRes.json();


        if (usersRes.ok) {
          setTotalUsers(usersData.totalUsers);
        }

        if (mutualFundsRes.ok) {
          setTotalMutualFunds(mutualFundsData.totalMutualFunds);
        }

        if (lifeInsuranceRes.ok) {
          setTotalLifeInsurance(lifeInsuranceData.totalLifeInsurance);
        }

        if (healthInsuranceRes.ok) {
          setTotalHealthInsurance(healthInsuranceData.totalHealthInsurance);
        }
        if (bondRes.ok) {
          setTotalBond(bondData.totalBonds);
        }

      } catch (error) {
        console.error("Dashboard Fetch Error:", error);
      } finally {
        setLoading(false);
      }

    };

    fetchDashboardData();

  }, []);

  return (
    <div className="flex-1 p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-6">
        Admin Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Total Users */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">
            Total Registered Users
          </p>

          <p className="text-3xl font-bold text-blue-600 mt-2">
            {loading ? "Loading..." : totalUsers}
          </p>
        </div>


        {/* Total Mutual Funds */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">
            Total Mutual Funds Added
          </p>

          <p className="text-3xl font-bold text-green-600 mt-2">
            {loading ? "Loading..." : totalMutualFunds}
          </p>
        </div>


        {/* Total Life Insurance */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">
            Total Life Insurance Records
          </p>

          <p className="text-3xl font-bold text-purple-600 mt-2">
            {loading ? "Loading..." : totalLifeInsurance}
          </p>
        </div>

        {/* Total Health Insurance */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">
            Total Health Insurance Records
          </p>
          <p className="text-3xl font-bold text-red-600 mt-2">
            {loading ? "Loading..." : totalHealthInsurance}
          </p>
</div>

        {/* Total Bonds */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
          <p className="text-gray-600 text-sm">
            Total Bonds Added
          </p>
          <p className="text-3xl font-bold text-yellow-600 mt-2">
            {loading ? "Loading..." : totalBond}
          </p>
        </div>

      </div>

    </div>
  );
}