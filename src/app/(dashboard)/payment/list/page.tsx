"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  Download,
  ChevronRight,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
  TrendingUp,
  MoreVertical,
  ChevronDown,
  X,
  Settings,
  LayoutDashboard,
  CreditCard,
  LogOut,
} from "lucide-react";

export default function PaymentDashboard() {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showSubMenu, setShowSubMenu] = useState<string | null>(null);
  const [filters, setFilters] = useState({
    dateRange: [] as string[],
    amountRange: [] as string[],
    bank: [] as string[],
    currency: [] as string[],
  });
  const [activeFilters, setActiveFilters] = useState<
    { type: string; count: number; values: string[] }[]
  >([]);

  const paymentItems = useMemo(
    () => [
      {
        id: 1,
        paymentId: "653518",
        date: "8 Sep, 2020",
        name: "Cameron Wilson",
        extension: "Cameron Wilson",
        bank: "",
        bankAccount: "74875",
        currency: "USD",
        amount: 928.41,
        fee: 200,
        total: 928.41,
        validated: "8 Sep, 2020",
        status: "Pending",
      },
      {
        id: 2,
        paymentId: "651535",
        date: "21 Sep, 2020",
        name: "Theresa Webb",
        extension: "Theresa Webb",
        bank: "",
        bankAccount: "45904",
        currency: "CDF",
        amount: 710.68,
        fee: 100,
        total: 710.68,
        validated: "21 Sep, 2020",
        status: "Pending",
      },
      {
        id: 3,
        paymentId: "449003",
        date: "1 Feb, 2020",
        name: "Guy Hawkins",
        extension: "",
        bank: "Afri Money",
        bankAccount: "13671",
        currency: "USD",
        amount: 328.85,
        fee: 300,
        total: 328.85,
        validated: "1 Feb, 2020",
        status: "Pending",
      },
      {
        id: 4,
        paymentId: "487441",
        date: "24 May, 2020",
        name: "Courtney Henry",
        extension: "",
        bank: "Airtel Money",
        bankAccount: "23340",
        currency: "CDF",
        amount: 854.08,
        fee: 75,
        total: 854.08,
        validated: "24 May, 2020",
        status: "Pending",
      },
      {
        id: 5,
        paymentId: "558612",
        date: "24 May, 2020",
        name: "Jane Cooper",
        extension: "",
        bank: "First Bank DRC",
        bankAccount: "16415",
        currency: "USD",
        amount: 779.58,
        fee: 100,
        total: 779.58,
        validated: "24 May, 2020",
        status: "Pending",
      },
      {
        id: 6,
        paymentId: "267400",
        date: "17 Oct, 2020",
        name: "Darrell Steward",
        extension: "",
        bank: "Illico Cash",
        bankAccount: "93457",
        currency: "CDF",
        amount: 490.51,
        fee: 300,
        total: 490.51,
        validated: "17 Oct, 2020",
        status: "Pending",
      },
      {
        id: 7,
        paymentId: "653518",
        date: "1 Feb, 2020",
        name: "Devon Lane",
        extension: "",
        bank: "Rakka Cash",
        bankAccount: "3398",
        currency: "USD",
        amount: 778.35,
        fee: 100,
        total: 778.35,
        validated: "1 Feb, 2020",
        status: "Pending",
      },
      {
        id: 8,
        paymentId: "653518",
        date: "8 Sep, 2020",
        name: "Robert Fox",
        extension: "",
        bank: "Echo Bank Pay",
        bankAccount: "18599",
        currency: "CDF",
        amount: 576.28,
        fee: 200,
        total: 576.28,
        validated: "8 Sep, 2020",
        status: "Pending",
      },
      {
        id: 9,
        paymentId: "558612",
        date: "22 Oct, 2020",
        name: "Ralph Edwards",
        extension: "",
        bank: "Finca",
        bankAccount: "10708",
        currency: "USD",
        amount: 275.43,
        fee: 100,
        total: 275.43,
        validated: "22 Oct, 2020",
        status: "Pending",
      },
      {
        id: 10,
        paymentId: "651535",
        date: "24 May, 2020",
        name: "Kristin Watson",
        extension: "",
        bank: "Airtel Money",
        bankAccount: "20079",
        currency: "USD",
        amount: 589.99,
        fee: 100,
        total: 589.99,
        validated: "24 May, 2020",
        status: "Pending",
      },
    ],
    []
  );

  // Filter options
  const filterOptions = {
    dateRange: [
      { value: "today", label: "Today" },
      { value: "last7days", label: "Last 7 days" },
      { value: "last30days", label: "Last 30 days" },
      { value: "thisMonth", label: "This month" },
    ],
    amountRange: [
      { value: "0-500", label: "$0 - $500" },
      { value: "500-1000", label: "$500 - $1,000" },
      { value: "1000+", label: "$1,000+" },
    ],
    bank: [
      { value: "Afri Money", label: "Afri Money" },
      { value: "Airtel Money", label: "Airtel Money" },
      { value: "First Bank DRC", label: "First Bank DRC" },
      { value: "Illico Cash", label: "Illico Cash" },
      { value: "Rakka Cash", label: "Rakka Cash" },
      { value: "Echo Bank Pay", label: "Echo Bank Pay" },
      { value: "Finca", label: "Finca" },
    ],
    currency: [
      { value: "USD", label: "USD" },
      { value: "CDF", label: "CDF" },
    ],
  };

  // Total pages recalculated when rowsPerPage or paymentItems change
  const totalPages = Math.max(1, Math.ceil(paymentItems.length / rowsPerPage));

  // Toggle filter value
  const toggleFilter = (filterType: keyof typeof filters, value: string) => {
    const currentFilters = filters[filterType];
    const newFilters = currentFilters.includes(value)
      ? currentFilters.filter((v) => v !== value)
      : [...currentFilters, value];

    const newAll = { ...filters, [filterType]: newFilters };
    setFilters(newAll);
    updateActiveFilters(newAll);
  };

  const updateActiveFilters = (newFilters: typeof filters) => {
    const active: { type: string; count: number; values: string[] }[] = [];
    (Object.keys(newFilters) as (keyof typeof filters)[]).forEach((key) => {
      const arr = newFilters[key];
      if (arr.length > 0) {
        active.push({ type: key, count: arr.length, values: arr });
      }
    });
    setActiveFilters(active);
  };

  const removeFilter = (filterType: keyof typeof filters) => {
    const newAll = { ...filters, [filterType]: [] };
    setFilters(newAll);
    updateActiveFilters(newAll);
  };

  const clearAllFilters = () => {
    const empty = { dateRange: [], amountRange: [], bank: [], currency: [] };
    setFilters(empty);
    setActiveFilters([]);
  };

  const getFilterCount = (filterType: keyof typeof filters) =>
    filters[filterType].length;

  // Apply search and basic filter (you can expand filter logic as needed)
  const filteredPayments = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    let items = paymentItems.slice();

    if (term) {
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          String(p.paymentId).includes(term) ||
          (p.bank || "").toLowerCase().includes(term)
      );
    }

    // Example: filter by currency
    if (filters.currency.length > 0) {
      items = items.filter((p) => filters.currency.includes(p.currency));
    }

    // Example: filter by bank
    if (filters.bank.length > 0) {
      items = items.filter((p) => filters.bank.includes(p.bank));
    }

    // (You can implement dateRange and amountRange handling here.)

    return items;
  }, [searchTerm, paymentItems, filters]);

  // Pagination slice
  const startIndex = (currentPage - 1) * rowsPerPage;
  const displayedItems = filteredPayments.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  // Ensure currentPage within bounds when filtering/pagination changes
  React.useEffect(() => {
    const newTotal = Math.max(1, Math.ceil(filteredPayments.length / rowsPerPage));
    if (currentPage > newTotal) setCurrentPage(newTotal);
  }, [filteredPayments.length, rowsPerPage, currentPage]);

  return (
    <div className="flex h-screen bg-gray-50">
      

        
       
       

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <div className="bg-white border-b px-8 py-4 flex justify-between items-center">
          <div>
            <div className="flex items-center text-sm text-gray-500 mb-1">
              <span>Payments</span>
              <ChevronRight className="w-4 h-4 mx-1" />
              <span>Payment Details</span>
            </div>
            <h1 className="text-2xl font-semibold">Payment Details</h1>
          </div>

          <div className="flex space-x-3">
            <button className="flex items-center space-x-2 px-5 py-2.5 border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-900 bg-white">
              <svg className="w-5 h-5 text-red-500" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="2" />
                <path d="M7 7l6 6M13 7l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="font-medium">Cancel</span>
            </button>

            <button className="flex items-center space-x-2 px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700">
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="8" stroke="white" strokeWidth="2" />
                <path d="M6 10l3 3 5-5" stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-medium">Approve</span>
            </button>
          </div>
        </div>

        <div className="p-8">
          {/* Payment information */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg font-semibold mb-4">Payment information</h2>

            <div className="grid grid-cols-4 gap-6 mb-6">
              <div>
                <div className="text-sm text-gray-500 mb-1">Payment ID</div>
                <div className="font-medium">1001</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Reason</div>
                <div className="font-medium">Invoice Payment</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Item Count</div>
                <div className="font-medium">5</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Skipped</div>
                <div className="font-medium">1</div>
              </div>

              <div>
                <div className="text-sm text-gray-500 mb-1">Success</div>
                <div className="font-medium">3</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Failed</div>
                <div className="font-medium">1</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">USD Amount</div>
                <div className="font-medium">$250</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">CDF Amount</div>
                <div className="font-medium">500,000 CDF</div>
              </div>

              <div>
                <div className="text-sm text-gray-500 mb-1">Created At</div>
                <div className="font-medium">8 Sep, 2025</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Updated At</div>
                <div className="font-medium">12 Sep, 2025</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Is Processed</div>
                <div className="font-medium">200</div>
              </div>
              <div>
                <div className="text-sm text-gray-500 mb-1">Status</div>
                <div className="font-medium">1001</div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4">
              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-600">USD Submitted</span>
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-2xl font-semibold mb-1">$250</div>
                <div className="text-xs text-gray-500">10 Transactions</div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-600">CDF Submitted</span>
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-2xl font-semibold mb-1">500,000 CDF</div>
                <div className="text-xs text-gray-500">500 Transactions</div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-600">USD Approved</span>
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-2xl font-semibold mb-1">$120</div>
                <div className="text-xs text-gray-500">10 Transactions</div>
              </div>

              <div className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-600">CDF Approved</span>
                  <TrendingUp className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-2xl font-semibold mb-1">30,000 CDF</div>
                <div className="text-xs text-gray-500">30 Transactions</div>
              </div>
            </div>
          </div>

          {/* Payment Items Table */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b">
              <h2 className="text-lg font-semibold mb-4">Payment Items</h2>

              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-2 flex-wrap">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search..."
                      className="pl-10 pr-4 py-2 border rounded-lg w-64"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>

                  <div className="relative">
                    <button
                      className="flex items-center space-x-2 px-4 py-2 border rounded-lg hover:bg-gray-50"
                      onClick={() => setShowFilterMenu(!showFilterMenu)}
                    >
                      <span>Filter</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {showFilterMenu && (
                      <div className="absolute top-full left-0 mt-2 w-64 bg-white border rounded-lg shadow-lg z-20">
                        <div className="py-2">
                          {/* Date Range */}
                          <div className="relative">
                            <button
                              className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 text-left"
                              onClick={() =>
                                setShowSubMenu(showSubMenu === "dateRange" ? null : "dateRange")
                              }
                            >
                              <span className="text-sm font-medium">
                                Date Range {getFilterCount("dateRange") > 0 && `(${getFilterCount("dateRange")})`}
                              </span>
                              <ChevronRight className="w-4 h-4" />
                            </button>

                            {showSubMenu === "dateRange" && (
                              <div className="absolute left-full top-0 ml-1 w-64 bg-white border rounded-lg shadow-lg">
                                <div className="py-2">
                                  {filterOptions.dateRange.map((option) => (
                                    <label
                                      key={option.value}
                                      className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                                    >
                                      <input
                                        type="checkbox"
                                        className="mr-3 w-4 h-4 rounded border-gray-300"
                                        checked={filters.dateRange.includes(option.value)}
                                        onChange={() => toggleFilter("dateRange", option.value)}
                                      />
                                      <span className="text-sm">{option.label}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Amount Range */}
                          <div className="relative">
                            <button
                              className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 text-left"
                              onClick={() =>
                                setShowSubMenu(showSubMenu === "amountRange" ? null : "amountRange")
                              }
                            >
                              <span className="text-sm font-medium">
                                Amount Range {getFilterCount("amountRange") > 0 && `(${getFilterCount("amountRange")})`}
                              </span>
                              <ChevronRight className="w-4 h-4" />
                            </button>

                            {showSubMenu === "amountRange" && (
                              <div className="absolute left-full top-0 ml-1 w-64 bg-white border rounded-lg shadow-lg">
                                <div className="py-2">
                                  {filterOptions.amountRange.map((option) => (
                                    <label
                                      key={option.value}
                                      className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                                    >
                                      <input
                                        type="checkbox"
                                        className="mr-3 w-4 h-4 rounded border-gray-300"
                                        checked={filters.amountRange.includes(option.value)}
                                        onChange={() => toggleFilter("amountRange", option.value)}
                                      />
                                      <span className="text-sm">{option.label}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Bank */}
                          <div className="relative">
                            <button
                              className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 text-left"
                              onClick={() => setShowSubMenu(showSubMenu === "bank" ? null : "bank")}
                            >
                              <span className="text-sm font-medium">
                                Bank {getFilterCount("bank") > 0 && `(${getFilterCount("bank")})`}
                              </span>
                              <ChevronRight className="w-4 h-4" />
                            </button>

                            {showSubMenu === "bank" && (
                              <div className="absolute left-full top-0 ml-1 w-64 bg-white border rounded-lg shadow-lg">
                                <div className="py-2">
                                  {filterOptions.bank.map((option) => (
                                    <label
                                      key={option.value}
                                      className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                                    >
                                      <input
                                        type="checkbox"
                                        className="mr-3 w-4 h-4 rounded border-gray-300"
                                        checked={filters.bank.includes(option.value)}
                                        onChange={() => toggleFilter("bank", option.value)}
                                      />
                                      <span className="text-sm">{option.label}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Currency */}
                          <div className="relative">
                            <button
                              className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 text-left"
                              onClick={() => setShowSubMenu(showSubMenu === "currency" ? null : "currency")}
                            >
                              <span className="text-sm font-medium">
                                Currency {getFilterCount("currency") > 0 && `(${getFilterCount("currency")})`}
                              </span>
                              <ChevronRight className="w-4 h-4" />
                            </button>

                            {showSubMenu === "currency" && (
                              <div className="absolute left-full top-0 ml-1 w-64 bg-white border rounded-lg shadow-lg">
                                <div className="py-2">
                                  {filterOptions.currency.map((option) => (
                                    <label
                                      key={option.value}
                                      className="flex items-center px-4 py-2 hover:bg-gray-50 cursor-pointer"
                                    >
                                      <input
                                        type="checkbox"
                                        className="mr-3 w-4 h-4 rounded border-gray-300"
                                        checked={filters.currency.includes(option.value)}
                                        onChange={() => toggleFilter("currency", option.value)}
                                      />
                                      <span className="text-sm">{option.label}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <button className="px-4 py-2 text-gray-600 hover:bg-gray-50 rounded-lg" onClick={clearAllFilters}>
                    Clear Filter
                  </button>

                  {activeFilters.length > 0 && (
                    <div className="flex flex-wrap gap-2 ml-2">
                      {activeFilters.map((filter) => (
                        <div key={filter.type} className="flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm">
                          <span className="capitalize">
                            {filter.type.replace(/([A-Z])/g, " $1").trim()}: {filter.count}
                          </span>
                          <button onClick={() => removeFilter(filter.type as keyof typeof filters)} className="ml-2 hover:bg-blue-100 rounded-full p-0.5">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <button className="flex items-center space-x-2 px-4 py-2 border rounded-lg hover:bg-gray-50">
                  <Download className="w-4 h-4" />
                  <span>Export Payments</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Sr No.</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Payment ID</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Initiated At</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Extension</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Bank</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Bank Account No.</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Currency</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Makuta Fee</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Total Amount</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Validated At</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y">
                  {displayedItems.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm">{item.id}</td>
                      <td className="px-6 py-4 text-sm">{item.paymentId}</td>
                      <td className="px-6 py-4 text-sm">{item.date}</td>
                      <td className="px-6 py-4 text-sm">{item.name}</td>
                      <td className="px-6 py-4 text-sm">{item.bank}</td>
                      <td className="px-6 py-4 text-sm">{item.bankAccount}</td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center space-x-2">
                          {item.currency === "USD" ? (
                            <svg className="w-5 h-4" viewBox="0 0 24 18" fill="none">
                              <rect width="24" height="18" fill="#B22234" />
                              <path d="M0 0h24v2H0V0zm0 4h24v2H0V4zm0 4h24v2H0V8zm0 4h24v2H0v-2zm0 4h24v2H0v-2z" fill="white" />
                              <rect width="10" height="10" fill="#3C3B6E" />
                            </svg>
                          ) : (
                            <svg className="w-5 h-4" viewBox="0 0 24 18" fill="none">
                              <rect width="24" height="18" fill="#007FFF" />
                              <rect x="0" y="0" width="8" height="18" fill="#007FFF" />
                              <rect x="8" y="0" width="8" height="18" fill="#F7D618" />
                              <rect x="16" y="0" width="8" height="18" fill="#CE1021" />
                              <path d="M6 9l2 4-2 4-2-4 2-4z" fill="#F7D618" />
                            </svg>
                          )}
                          <span>{item.currency}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">{item.amount}</td>
                      <td className="px-6 py-4 text-sm">{item.fee}</td>
                      <td className="px-6 py-4 text-sm">{item.total}</td>
                      <td className="px-6 py-4 text-sm">{item.validated}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-yellow-100 text-yellow-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-600 mr-1.5" />
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <button className="text-gray-400 hover:text-gray-600">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-6 py-4 flex justify-between items-center border-t">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Rows per page</span>
                <select
                  className="border rounded px-2 py-1 text-sm"
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setCurrentPage(1); // reset to first page when page size changes
                  }}
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  Page {currentPage} of {Math.max(1, Math.ceil(filteredPayments.length / rowsPerPage))}
                </span>

                <div className="flex space-x-1">
                  <button
                    className="p-1 border rounded hover:bg-gray-50 disabled:opacity-50"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage(1)}
                  >
                    <ChevronsLeft className="w-4 h-4" />
                  </button>
                  <button
                    className="p-1 border rounded hover:bg-gray-50 disabled:opacity-50"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    className="p-1 border rounded hover:bg-gray-50 disabled:opacity-50"
                    disabled={currentPage === Math.max(1, Math.ceil(filteredPayments.length / rowsPerPage))}
                    onClick={() => setCurrentPage((p) => p + 1)}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    className="p-1 border rounded hover:bg-gray-50 disabled:opacity-50"
                    disabled={currentPage === Math.max(1, Math.ceil(filteredPayments.length / rowsPerPage))}
                    onClick={() => setCurrentPage(Math.max(1, Math.ceil(filteredPayments.length / rowsPerPage)))}
                  >
                    <ChevronsRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
}
