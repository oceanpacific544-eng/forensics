/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/home/HomePage';
import { DepartmentsHubPage } from './pages/home/DepartmentsHubPage';
import { OrgAboutPage } from './pages/organization/OrgAboutPage';
import { OrgTeamStandardsPage } from './pages/organization/OrgTeamStandardsPage';
import { OrgContactPage } from './pages/organization/OrgContactPage';
import { BioEvidencePage } from './pages/biology/BioEvidencePage';
import { BioCustodyPage } from './pages/biology/BioCustodyPage';
import { BioDnaProfilingPage } from './pages/biology/BioDnaProfilingPage';
import { BioSerologyReportPage } from './pages/biology/BioSerologyReportPage';
import { ChemTraceToxicologyPage } from './pages/chemistry/ChemTraceToxicologyPage';
import { ChemInstrumentationPage } from './pages/chemistry/ChemInstrumentationPage';
import { ChemSamplePrepPage } from './pages/chemistry/ChemSamplePrepPage';
import { ChemTechniqueMatcherPage } from './pages/chemistry/ChemTechniqueMatcherPage';
import { CyberAcquisitionPage } from './pages/cyber/CyberAcquisitionPage';
import { CyberOsFilesystemPage } from './pages/cyber/CyberOsFilesystemPage';
import { CyberNetworkCloudPage } from './pages/cyber/CyberNetworkCloudPage';
import { CyberTriageTimelinePage } from './pages/cyber/CyberTriageTimelinePage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Home & Cross-Department Hub (2 Pages) */}
          <Route path="/" element={<HomePage />} />
          <Route path="/departments" element={<DepartmentsHubPage />} />

          {/* MASTERMIND Organization (3 Pages) */}
          <Route path="/organization/about" element={<OrgAboutPage />} />
          <Route path="/organization/team-standards" element={<OrgTeamStandardsPage />} />
          <Route path="/organization/contact" element={<OrgContactPage />} />

          {/* Biological Forensics Department (4 Pages) */}
          <Route path="/biology/evidence-collection" element={<BioEvidencePage />} />
          <Route path="/biology/chain-of-custody" element={<BioCustodyPage />} />
          <Route path="/biology/dna-profiling" element={<BioDnaProfilingPage />} />
          <Route path="/biology/serology-report" element={<BioSerologyReportPage />} />

          {/* Chemical Forensics Department (4 Pages) */}
          <Route path="/chemistry/trace-toxicology" element={<ChemTraceToxicologyPage />} />
          <Route path="/chemistry/instrumentation" element={<ChemInstrumentationPage />} />
          <Route path="/chemistry/sample-prep-qc" element={<ChemSamplePrepPage />} />
          <Route path="/chemistry/technique-matcher" element={<ChemTechniqueMatcherPage />} />

          {/* Cyber Forensics Department (4 Pages) */}
          <Route path="/cyber/acquisition-hashing" element={<CyberAcquisitionPage />} />
          <Route path="/cyber/os-filesystem" element={<CyberOsFilesystemPage />} />
          <Route path="/cyber/network-cloud-mobile" element={<CyberNetworkCloudPage />} />
          <Route path="/cyber/triage-timeline" element={<CyberTriageTimelinePage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
