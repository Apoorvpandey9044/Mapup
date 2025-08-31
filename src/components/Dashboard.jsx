import React, { useState, useEffect, useMemo } from 'react';
import { evData, processData, filterData, searchData } from '../data/evData';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, ComposedChart
} from 'recharts';
import { Search, Filter, Download, TrendingUp, Car, MapPin, DollarSign, Battery } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#A569BD', '#5DADE2', '#48C9B0', '#EC7063', '#AF7AC5', '#5499C7'];

function Dashboard() {
  const [data, setData] = useState(null);
  const [summary, setSummary] = useState(null);
  const [filters, setFilters] = useState({
    make: 'all',
    modelYear: 'all',
    county: 'all',
    minRange: '',
    maxRange: '',
    minMSRP: '',
    maxMSRP: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    // Simulate data loading
    const processed = processData(evData);
    setData(processed);
    setSummary(processed.summary);
  }, []);

  const filteredData = useMemo(() => {
    if (!data) return null;
    let filtered = data.allData;
    
    // Apply search
    filtered = searchData(filtered, searchTerm);
    
    // Apply filters
    filtered = filterData(filtered, filters);
    
    return filtered;
  }, [data, searchTerm, filters]);

  const processedFilteredData = useMemo(() => {
    if (!filteredData) return null;
    return processData(filteredData);
  }, [filteredData]);

  if (!data || !filteredData || !processedFilteredData) {
    return <div className="loading">Loading data...</div>;
  }

  // Prepare data for charts
  const makeData = Object.entries(processedFilteredData.byMake).map(([key, value]) => ({ name: key, value }));
  const yearData = Object.entries(processedFilteredData.byYear).map(([key, value]) => ({ year: key, count: value }));
  const countyData = Object.entries(processedFilteredData.byCounty).map(([key, value]) => ({ name: key, value }));
  const vehicleTypeData = Object.entries(processedFilteredData.byVehicleType).map(([key, value]) => ({ name: key, value }));
  const rangeData = Object.entries(processedFilteredData.rangeDistribution).map(([key, value]) => ({ range: key, count: value }));
  const msrpData = Object.entries(processedFilteredData.msrpDistribution).map(([key, value]) => ({ price: key, count: value }));
  const topModelsData = Object.entries(processedFilteredData.topModels).map(([key, value]) => ({ model: key, count: value }));

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const currentData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const exportData = () => {
    const csvContent = [
      Object.keys(filteredData[0]).join(','),
      ...filteredData.map(item => Object.values(item).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ev_data_export.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="dashboard">
      <header className="header">
        <h1>Electric Vehicle Population Dashboard</h1>
        <p>Key insights and trends from the EV dataset</p>
      </header>

      {/* Search and Filter Section */}
      <section className="controls-section">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search vehicles..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
        </div>
        
        <div className="filters-grid">
          <div className="filter-group">
            <label>Make</label>
            <select 
              value={filters.make} 
              onChange={(e) => handleFilterChange('make', e.target.value)}
            >
              <option value="all">All Makes</option>
              {Object.keys(data.byMake).map(make => (
                <option key={make} value={make}>{make}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Model Year</label>
            <select 
              value={filters.modelYear} 
              onChange={(e) => handleFilterChange('modelYear', e.target.value)}
            >
              <option value="all">All Years</option>
              {Object.keys(data.byYear).sort().map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label>County</label>
            <select 
              value={filters.county} 
              onChange={(e) => handleFilterChange('county', e.target.value)}
            >
              <option value="all">All Counties</option>
              {Object.keys(data.byCounty).map(county => (
                <option key={county} value={county}>{county}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label>Electric Range</label>
            <div className="range-inputs">
              <input
                type="number"
                placeholder="Min"
                value={filters.minRange}
                onChange={(e) => handleFilterChange('minRange', e.target.value)}
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxRange}
                onChange={(e) => handleFilterChange('maxRange', e.target.value)}
              />
            </div>
          </div>
          
          <div className="filter-group">
            <label>Base MSRP</label>
            <div className="range-inputs">
              <input
                type="number"
                placeholder="Min"
                value={filters.minMSRP}
                onChange={(e) => handleFilterChange('minMSRP', e.target.value)}
              />
              <span>-</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxMSRP}
                onChange={(e) => handleFilterChange('maxMSRP', e.target.value)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-grid">
        <div className="stat-card">
          <Car size={24} />
          <h3>Total Vehicles</h3>
          <div className="value">{processedFilteredData.summary.totalVehicles}</div>
          <div className="trend">Filtered from {summary.totalVehicles} total</div>
        </div>
        
        <div className="stat-card">
          <Battery size={24} />
          <h3>Avg Range</h3>
          <div className="value">{processedFilteredData.summary.avgRange} mi</div>
          <div className="trend">
            {processedFilteredData.summary.minRange}-{processedFilteredData.summary.maxRange} mi
          </div>
        </div>
        
        <div className="stat-card">
          <DollarSign size={24} />
          <h3>Avg MSRP</h3>
          <div className="value">${processedFilteredData.summary.avgMSRP.toLocaleString()}</div>
          <div className="trend">
            ${processedFilteredData.summary.minMSRP.toLocaleString()}-${processedFilteredData.summary.maxMSRP.toLocaleString()}
          </div>
        </div>
        
        <div className="stat-card">
          <MapPin size={24} />
          <h3>Counties</h3>
          <div className="value">{processedFilteredData.summary.totalCounties}</div>
          <div className="trend">of {summary.totalCounties} total</div>
        </div>
        
        <div className="stat-card">
          <TrendingUp size={24} />
          <h3>Makes</h3>
          <div className="value">{processedFilteredData.summary.totalMakes}</div>
          <div className="trend">of {summary.totalMakes} total</div>
        </div>
        
        <div className="stat-card">
          <Filter size={24} />
          <h3>Models</h3>
          <div className="value">{processedFilteredData.summary.totalModels}</div>
          <div className="trend">of {summary.totalModels} total</div>
        </div>
      </section>

      {/* Charts Section */}
      <section className="charts-grid">
        <div className="chart-card">
          <h3>Vehicles by Make</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={makeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Vehicles by Model Year</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={yearData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Electric Range Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={rangeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#FF8042" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>MSRP Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={msrpData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="price" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#00C49F" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Vehicles by County</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={countyData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label
              >
                {countyData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Vehicle Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={vehicleTypeData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#A569BD"
                label
              >
                {vehicleTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Data Table Section */}
      <section className="data-table">
        <div className="table-header">
          <h3>Filtered Data ({filteredData.length} vehicles)</h3>
          <button onClick={exportData} className="export-btn">
            <Download size={16} />
            Export CSV
          </button>
        </div>
        
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>VIN</th>
                <th>Make</th>
                <th>Model</th>
                <th>Model Year</th>
                <th>County</th>
                <th>Electric Range</th>
                <th>Base MSRP</th>
                <th>Vehicle Type</th>
              </tr>
            </thead>
            <tbody>
              {currentData.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.VIN}</td>
                  <td>{item.Make}</td>
                  <td>{item.Model}</td>
                  <td>{item['Model Year']}</td>
                  <td>{item.County}</td>
                  <td>{item['Electric Range']} mi</td>
                  <td>${item['Base MSRP'].toLocaleString()}</td>
                  <td>{item['Electric Vehicle Type']}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {totalPages > 1 && (
          <div className="pagination">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            
            <span>Page {currentPage} of {totalPages}</span>
            
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
