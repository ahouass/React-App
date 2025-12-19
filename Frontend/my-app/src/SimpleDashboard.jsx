import React from 'react';

import 'bootstrap/dist/css/bootstrap.min.css'


const SimpleDashboard = () => {
  return (
    <div className="simple-dashboard">
      {/* Welcome Card */}
      <div className="card welcome-card shadow-sm mb-4">
        <div className="card-body">
          <h1 className="card-title">Welcome back, Admin!</h1>
          <p className="card-text text-muted">Here's your quick overview for today.</p>
          <button className="btn btn-primary">View Reports</button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="row g-3 mb-4">
        <div className="col-md-3 col-sm-6">
          <div className="card stat-card shadow-sm">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon me-3">📊</div>
                <div>
                  <h5 className="mb-0">1,245</h5>
                  <small className="text-muted">Total Users</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 col-sm-6">
          <div className="card stat-card shadow-sm">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon me-3">💰</div>
                <div>
                  <h5 className="mb-0">$12,580</h5>
                  <small className="text-muted">Revenue</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 col-sm-6">
          <div className="card stat-card shadow-sm">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon me-3">📈</div>
                <div>
                  <h5 className="mb-0">68%</h5>
                  <small className="text-muted">Growth</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="col-md-3 col-sm-6">
          <div className="card stat-card shadow-sm">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <div className="stat-icon me-3">📱</div>
                <div>
                  <h5 className="mb-0">324</h5>
                  <small className="text-muted">Active Now</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Recent Orders</h5>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Status</th>
                      <th>Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>#ORD-7841</td>
                      <td>John Smith</td>
                      <td><span className="badge bg-success">Completed</span></td>
                      <td>$245.99</td>
                    </tr>
                    <tr>
                      <td>#ORD-7840</td>
                      <td>Sarah Johnson</td>
                      <td><span className="badge bg-warning">Pending</span></td>
                      <td>$128.50</td>
                    </tr>
                    <tr>
                      <td>#ORD-7839</td>
                      <td>Mike Brown</td>
                      <td><span className="badge bg-primary">Processing</span></td>
                      <td>$89.99</td>
                    </tr>
                    <tr>
                      <td>#ORD-7838</td>
                      <td>Emma Wilson</td>
                      <td><span className="badge bg-success">Completed</span></td>
                      <td>$342.00</td>
                    </tr>
                    <tr>
                      <td>#ORD-7837</td>
                      <td>Alex Davis</td>
                      <td><span className="badge bg-danger">Cancelled</span></td>
                      <td>$56.75</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <button className="btn btn-outline-secondary w-100 mt-3">View All Orders</button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Quick Actions</h5>
              <div className="d-grid gap-2">
                <button className="btn btn-outline-primary text-start">
                  <i className="bi bi-plus-circle me-2"></i>
                  Add New User
                </button>
                <button className="btn btn-outline-success text-start">
                  <i className="bi bi-file-earmark-text me-2"></i>
                  Generate Report
                </button>
                <button className="btn btn-outline-info text-start">
                  <i className="bi bi-gear me-2"></i>
                  Settings
                </button>
                <button className="btn btn-outline-warning text-start">
                  <i className="bi bi-bell me-2"></i>
                  Notifications
                </button>
                <button className="btn btn-outline-danger text-start">
                  <i className="bi bi-question-circle me-2"></i>
                  Help & Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleDashboard;