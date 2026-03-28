import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { FirePlanner } from './pages/FirePlanner';
import { TaxWizard } from './pages/TaxWizard';
import { CouplesMoney } from './pages/CouplesMoney';

import StitchPortfolio from './pages/StitchPortfolio';
import StitchTax from './pages/StitchTax';
import StitchDashboardLight from './pages/StitchDashboardLight';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>

        <Route path="/stitch/portfolio" element={<StitchPortfolio />} />
        <Route path="/stitch/tax" element={<StitchTax />} />
        <Route path="/stitch/dashboard-light" element={<StitchDashboardLight />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/fire" element={<FirePlanner />} />
          <Route path="/analyze" element={<TaxWizard />} />
          <Route path="/couples" element={<CouplesMoney />} />
          <Route path="*" element={<div className="p-8 text-center text-text-secondary">Coming Soon</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
