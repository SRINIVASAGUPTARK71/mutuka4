"use client";

import React, { useState } from 'react';
import { Search, Filter, ChevronDown, MoreVertical, Plus, ChevronRight, X } from 'lucide-react';

const PaymentDashboard = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    reason: [],
    status: [],
    createdAt: { start: '', end: '' },
    updatedAt: { start: '', end: '' },
    usdAmount: { min: '', max: '' },
    cdfAmount: { min: '', max: '' }
  });

  const initialPayments = [
    {
      id: 1,
      paymentId: 1001,
      reason: 'Invoice Payment',
      itemCount: 5,
      skipped: 1,
      success: 3,
      failed: 1,
      usdAmount: '$250',
      cdfAmount: '500,000 CDF',
      createdAt: '8 Sep, 2025',
      updatedAt: '12 Sep, 2025',
      status: 'Success'
    },
    {
      id: 2,
      paymentId: 1002,
      reason: 'Subscription Fee',
      itemCount: 2,
      skipped: 0,
      success: 2,
      failed: 0,
      usdAmount: '$20',
      cdfAmount: '40,000 CDF',
      createdAt: '21 Sep, 2025',
      updatedAt: '30 Sep, 2025',
      status: 'Success'
    },
    {
      id: 3,
      paymentId: 1003,
      reason: 'Refund Process',
      itemCount: 3,
      skipped: 0,
      success: 0,
      failed: 3,
      usdAmount: '$0',
      cdfAmount: '0 CDF',
      createdAt: '1 Feb, 2025',
      updatedAt: '23 Feb, 2025',
      status: 'Failed'
    }
  ];

  const [payments] = useState(initialPayments);

  const clearFilters = () => {
    setActiveFilters({
      reason: [],
      status: [],
      createdAt: { start: '', end: '' },
      updatedAt: { start: '', end: '' },
      usdAmount: { min: '', max: '' },
      cdfAmount: { min: '', max: '' }
    });
  };

  const hasActiveFilters = () => {
    return (
      activeFilters.reason.length > 0 ||
      activeFilters.status.length > 0 ||
      activeFilters.createdAt.start ||
      activeFilters.createdAt.end ||
      activeFilters.updatedAt.start ||
      activeFilters.updatedAt.end ||
      activeFilters.usdAmount.min ||
      activeFilters.usdAmount.max ||
      activeFilters.cdfAmount.min ||
      activeFilters.cdfAmount.max
    );
  };

  const filteredPayments = payments.filter(payment => {
    const matchesSearch =
      payment.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.paymentId.toString().includes(searchTerm);

    const matchesReason =
      activeFilters.reason.length === 0 || activeFilters.reason.includes(payment.reason);

    const matchesStatus =
      activeFilters.status.length === 0 || activeFilters.status.includes(payment.status);

    const usdValue = parseFloat(payment.usdAmount.replace('$', ''));
    const matchesUSD =
      (!activeFilters.usdAmount.min || usdValue >= parseFloat(activeFilters.usdAmount.min)) &&
      (!activeFilters.usdAmount.max || usdValue <= parseFloat(activeFilters.usdAmount.max));

    const cdfValue = parseFloat(payment.cdfAmount.replace(/,/g, '').replace(' CDF', ''));
    const matchesCDF =
      (!activeFilters.cdfAmount.min || cdfValue >= parseFloat(activeFilters.cdfAmount.min)) &&
      (!activeFilters.cdfAmount.max || cdfValue <= parseFloat(activeFilters.cdfAmount.max));

    return matchesSearch && matchesReason && matchesStatus && matchesUSD && matchesCDF;
  });

  return (
    <div className="flex h-screen bg-gray-50">


      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="bg-white border-b border-gray-200 p-6">
          <h1 className="text-2xl font-semibold text-gray-900">Payments</h1>
        </div>

        <div className="p-6">
          <div className="bg-white rounded-lg shadow">
            {/* Search and Filters */}
            <div className="p-4 border-b border-gray-200 flex gap-3 relative">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                onClick={() => setFilterOpen(!filterOpen)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <Filter className="w-4 h-4" />
                Filter
                <ChevronDown className="w-4 h-4" />
              </button>

              <button
                onClick={clearFilters}
                disabled={!hasActiveFilters()}
                className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Clear Filter
              </button>

              <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800">
                <Plus className="w-4 h-4" />
                New payment
                <ChevronDown className="w-4 h-4" />
              </button>

              {filterOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="py-2">
                    {['Reason', 'Status', 'Created At', 'Updated At', 'USD Amount / CDF Amount'].map((label) => (
                      <button
                        key={label}
                        className="w-full px-4 py-3 text-left hover:bg-gray-50 flex items-center justify-between"
                      >
                        <span className="text-gray-900 text-base">{label}</span>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Active Filters */}
            {hasActiveFilters() && (
              <div className="px-4 py-2 border-b border-gray-200 flex flex-wrap gap-2">
                {activeFilters.reason.map((reason) => (
                  <span
                    key={reason}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs"
                  >
                    Reason: {reason}
                    <button
                      onClick={() =>
                        setActiveFilters({
                          ...activeFilters,
                          reason: activeFilters.reason.filter((r) => r !== reason)
                        })
                      }
                      className="hover:bg-blue-200 rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}

                {activeFilters.status.map((status) => (
                  <span
                    key={status}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs"
                  >
                    Status: {status}
                    <button
                      onClick={() =>
                        setActiveFilters({
                          ...activeFilters,
                          status: activeFilters.status.filter((s) => s !== status)
                        })
                      }
                      className="hover:bg-blue-200 rounded-full"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Payments Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    {[
                      'Sr No.',
                      'ID',
                      'Reason (Title)',
                      'Item Count',
                      'Skipped',
                      'Success',
                      'Failed',
                      'USD Amount',
                      'CDF Amount',
                      'Created At',
                      'Updated At',
                      'Status',
                      'Action'
                    ].map((header) => (
                      <th
                        key={header}
                        className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>

                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredPayments.map((payment) => (
                    <tr key={payment.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.id}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.paymentId}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.reason}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.itemCount}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.skipped}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.success}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.failed}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.usdAmount}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.cdfAmount}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.createdAt}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payment.updatedAt}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                            payment.status === 'Success'
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              payment.status === 'Success' ? 'bg-green-500' : 'bg-red-500'
                            }`}
                          ></span>
                          {payment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        <button className="hover:bg-gray-100 p-1 rounded">
                          <MoreVertical className="w-5 h-5 text-gray-600" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentDashboard;
