import React, { useState, useEffect } from 'react';
import {
  FileSpreadsheet,
  SlidersHorizontal,
  RefreshCw,
  Sparkles,
  Layers,
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  Download,
  Clock,
  FileText,
  TableProperties,
  Database,
  Globe,
  RotateCw
} from 'lucide-react';

import FileUploader from './components/FileUploader';
import StatsOverview from './components/StatsOverview';
import PivotTableViewer from './components/PivotTableViewer';
import SecondaryPivotsViewer from './components/SecondaryPivotsViewer';
import FeedbackTablesViewer from './components/FeedbackTablesViewer';
import OverdueFaultsViewer from './components/OverdueFaultsViewer';
import ColumnMapperModal from './components/ColumnMapperModal';
import CleanedDataDrawer from './components/CleanedDataDrawer';

import { processExcelData, exportAllSheetsToWorkbook } from './utils/excelProcessor';
import { t } from './translations/i18n';

export default function App() {
  // Language State: 'ar' or 'en'
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('app_lang') || 'ar';
  });

  // Live Device Clock state (updates every second)
  const [currentDeviceClock, setCurrentDeviceClock] = useState(new Date());

  // Reference time used for >4h calculations (defaults to current device time)
  const [referenceTime, setReferenceTime] = useState(new Date());

  // Upload timestamp of the active file
  const [uploadTimestamp, setUploadTimestamp] = useState(null);

  const [fileData, setFileData] = useState(null);
  const [columnMapping, setColumnMapping] = useState({
    siteIdCol: '',
    regionCol: '',
    chronicCol: '',
    groupCol: '',
    faultTimeCol: '',
    resolutionCol: '',
    resolutionFaultCol: '',
    descriptionCol: '',
    ntraCol: ''
  });
  const [processedResult, setProcessedResult] = useState(null);
  const [isMappingModalOpen, setIsMappingModalOpen] = useState(false);
  const [processingError, setProcessingError] = useState('');
  const [activeMainTab, setActiveMainTab] = useState('govPivot');

  // Keep live device clock ticking every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDeviceClock(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Sync document language & direction
  useEffect(() => {
    localStorage.setItem('app_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  // Re-process data whenever fileData, columnMapping, or referenceTime changes
  useEffect(() => {
    if (!fileData || !fileData.rawData) {
      setProcessedResult(null);
      return;
    }

    try {
      setProcessingError('');
      const result = processExcelData(fileData.rawData, columnMapping, referenceTime);
      setProcessedResult(result);
    } catch (err) {
      console.error('Error processing Excel data:', err);
      setProcessingError(err.message || (lang === 'ar' ? 'حدث خطأ أثناء معالجة البيانات' : 'Error processing data'));
    }
  }, [fileData, columnMapping, referenceTime, lang]);

  // Toggle Language
  const toggleLanguage = () => {
    setLang(prev => (prev === 'ar' ? 'en' : 'ar'));
  };

  // Sync Clock Now (Re-evaluates >4 hours against current device clock)
  const handleSyncClock = () => {
    setReferenceTime(new Date());
  };

  // When a real file is loaded
  const handleDataLoaded = (data) => {
    const now = new Date();
    setUploadTimestamp(now);
    setReferenceTime(now);
    setFileData(data);
    setColumnMapping({
      siteIdCol: data.detectedColumns.siteIdCol,
      regionCol: data.detectedColumns.regionCol,
      chronicCol: data.detectedColumns.chronicCol,
      groupCol: data.detectedColumns.groupCol,
      faultTimeCol: data.detectedColumns.faultTimeCol,
      resolutionCol: data.detectedColumns.resolutionCol,
      resolutionFaultCol: data.detectedColumns.resolutionFaultCol || '',
      descriptionCol: data.detectedColumns.descriptionCol,
      ntraCol: data.detectedColumns.ntraCol
    });
  };

  // When demo data is loaded
  const handleSampleLoaded = (sample) => {
    const now = new Date();
    setUploadTimestamp(now);
    setReferenceTime(now);
    setFileData({
      fileName: sample.fileName,
      headers: sample.headers,
      rawData: sample.rawData
    });
    setColumnMapping({
      siteIdCol: sample.detectedColumns.siteIdCol,
      regionCol: sample.detectedColumns.regionCol,
      chronicCol: sample.detectedColumns.chronicCol,
      groupCol: sample.detectedColumns.groupCol,
      faultTimeCol: sample.detectedColumns.faultTimeCol,
      resolutionCol: sample.detectedColumns.resolutionCol,
      resolutionFaultCol: sample.detectedColumns.resolutionFaultCol || '',
      descriptionCol: sample.detectedColumns.descriptionCol,
      ntraCol: sample.detectedColumns.ntraCol
    });
  };

  const handleReset = () => {
    setFileData(null);
    setProcessedResult(null);
    setUploadTimestamp(null);
    setColumnMapping({
      siteIdCol: '',
      regionCol: '',
      chronicCol: '',
      groupCol: '',
      faultTimeCol: '',
      resolutionCol: '',
      resolutionFaultCol: '',
      descriptionCol: '',
      ntraCol: ''
    });
  };

  const handleMappingFieldChange = (key, value) => {
    setColumnMapping(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleExportFullWorkbook = () => {
    if (!processedResult) return;
    const baseName = fileData?.fileName ? fileData.fileName.replace(/\.[^/.]+$/, '') : 'NFM_Delta';
    const reportName = lang === 'ar' ? `${baseName}_التقرير_الشامل.xlsx` : `${baseName}_Complete_Report.xlsx`;
    exportAllSheetsToWorkbook(processedResult, reportName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-indigo-50/30 text-slate-900 pb-12 font-sans">
      {/* Top Navigation Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-500 flex items-center justify-center text-slate-950 font-black shadow-md shadow-amber-500/20">
              <FileSpreadsheet className="w-6 h-6 text-slate-900" />
            </div>
            <div>
              <h1 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span>{t('appTitle', lang)}</span>
                <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
                  {t('badge', lang)}
                </span>
              </h1>
              <p className="text-[11px] text-slate-500">
                {t('appSubtitle', lang)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Live Device Clock Widget */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-mono">
              <Clock className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
              <span className="text-slate-500 font-sans font-medium text-[11px]">{t('deviceClock', lang)}</span>
              <span className="font-bold text-slate-800">
                {currentDeviceClock.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
              </span>
              {uploadTimestamp && (
                <>
                  <span className="text-slate-300">|</span>
                  <span className="text-slate-500 font-sans font-medium text-[11px]">{t('uploadTime', lang)}</span>
                  <span className="font-bold text-indigo-700">
                    {uploadTimestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </>
              )}
            </div>

            {/* Sync Clock Button */}
            {fileData && (
              <button
                onClick={handleSyncClock}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition active:scale-95"
                title={t('syncClock', lang)}
              >
                <RotateCw className="w-3.5 h-3.5 text-rose-600" />
                <span className="hidden sm:inline">{t('syncClock', lang)}</span>
              </button>
            )}

            {/* Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-slate-800 hover:bg-slate-700 text-white shadow-sm transition active:scale-95"
              title="Switch Language / تبديل اللغة"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{t('switchLang', lang)}</span>
            </button>

            {/* Export Full Workbook */}
            {processedResult && (
              <button
                onClick={handleExportFullWorkbook}
                className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm transition active:scale-95"
                title={t('exportFullReport', lang)}
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t('exportFullReport', lang)}</span>
              </button>
            )}

            {fileData && (
              <button
                onClick={() => setIsMappingModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 shadow-sm transition active:scale-95"
                title={t('columnSettings', lang)}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
                <span className="hidden md:inline">{t('columnSettings', lang)}</span>
              </button>
            )}

            {fileData && (
              <button
                onClick={handleReset}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition active:scale-95"
                title={t('reset', lang)}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t('reset', lang)}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Rules Summary Banner */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-indigo-900 font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>{t('rulesTitle', lang)}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-slate-600">
            <span className="bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 font-medium">
              {t('rule1', lang)}
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 font-medium">
              {t('rule2', lang)}
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 font-medium">
              {t('rule3', lang)}
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 font-medium">
              {t('rule4', lang)}
            </span>
            <span className="bg-slate-100 px-2 py-0.5 rounded-lg border border-slate-200 font-medium">
              {t('rule5', lang)}
            </span>
            <span className="bg-rose-50 text-rose-700 px-2 py-0.5 rounded-lg border border-rose-200 font-bold">
              {t('rule6', lang)}
            </span>
          </div>
        </div>

        {/* File Upload Section */}
        <FileUploader
          onDataLoaded={handleDataLoaded}
          onSampleLoaded={handleSampleLoaded}
          currentFileName={fileData?.fileName}
          onReset={handleReset}
          lang={lang}
        />

        {/* Processing Error Notice */}
        {processingError && (
          <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-700 text-xs flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 flex-shrink-0 text-rose-600" />
            <div>
              <p className="font-bold">{t('errorTitle', lang)}</p>
              <p>{processingError}</p>
            </div>
          </div>
        )}

        {/* Processed Results View */}
        {processedResult && (
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* KPI Overview Cards */}
            <StatsOverview auditStats={processedResult.auditStats} lang={lang} />

            {/* Navigation Tabs for Views */}
            <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveMainTab('govPivot')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                  activeMainTab === 'govPivot'
                    ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <TableProperties className="w-4 h-4" />
                <span>{t('tabGovPivot', lang)}</span>
              </button>

              <button
                onClick={() => setActiveMainTab('secondaryPivots')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                  activeMainTab === 'secondaryPivots'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>{t('tabSecondaryPivots', lang)}</span>
              </button>

              <button
                onClick={() => setActiveMainTab('feedbacks')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                  activeMainTab === 'feedbacks'
                    ? 'bg-blue-800 text-white shadow-md'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>{t('tabFeedbacks', lang)}</span>
              </button>

              <button
                onClick={() => setActiveMainTab('overdue')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                  activeMainTab === 'overdue'
                    ? 'bg-rose-700 text-white shadow-md'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Clock className="w-4 h-4 text-rose-500" />
                <span>{t('tabOverdue', lang)}</span>
                {(processedResult.auditStats.overdueNfmCount > 0 || processedResult.auditStats.overdueOtherCount > 0) && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-rose-200 text-rose-900 font-black">
                    {processedResult.auditStats.overdueNfmCount + processedResult.auditStats.overdueOtherCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveMainTab('audit')}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition ${
                  activeMainTab === 'audit'
                    ? 'bg-slate-800 text-white shadow-md'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                <Database className="w-4 h-4" />
                <span>{t('tabAudit', lang)}</span>
              </button>
            </div>

            {/* Tab 1: Primary Gov Pivot */}
            {activeMainTab === 'govPivot' && (
              <PivotTableViewer
                pivotRows={processedResult.pivotRows}
                grandTotal={processedResult.grandTotal}
                cleanedRows={processedResult.cleanedRows}
                fileName={fileData?.fileName}
                lang={lang}
              />
            )}

            {/* Tab 2: Secondary Pivots */}
            {activeMainTab === 'secondaryPivots' && (
              <SecondaryPivotsViewer
                resolutionAll={processedResult.resolutionAll}
                resolutionNfm={processedResult.resolutionNfm}
                assignedGroupSummary={processedResult.assignedGroupSummary}
                fileName={fileData?.fileName}
                lang={lang}
              />
            )}

            {/* Tab 3: Feedback Tables */}
            {activeMainTab === 'feedbacks' && (
              <FeedbackTablesViewer
                feedbacks={processedResult.feedbacks}
                fileName={fileData?.fileName}
                lang={lang}
              />
            )}

            {/* Tab 4: Overdue Faults (> 4 Hours) */}
            {activeMainTab === 'overdue' && (
              <OverdueFaultsViewer
                overdueFaults={processedResult.overdueFaults}
                referenceTime={referenceTime}
                fileName={fileData?.fileName}
                lang={lang}
              />
            )}

            {/* Tab 5: Data Audit Drawer */}
            {activeMainTab === 'audit' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-sm font-bold text-slate-700">
                    {t('auditTitle', lang)}
                  </h3>
                  <span className="text-xs text-slate-400">
                    {t('auditSub', lang)}
                  </span>
                </div>
                <CleanedDataDrawer
                  cleanedRows={processedResult.cleanedRows}
                  discardedRows={processedResult.discardedRows}
                  lang={lang}
                />
              </div>
            )}
          </div>
        )}
      </main>

      {/* Column Mapping Modal */}
      <ColumnMapperModal
        isOpen={isMappingModalOpen}
        onClose={() => setIsMappingModalOpen(false)}
        headers={fileData?.headers || []}
        columnMapping={columnMapping}
        onMappingChange={handleMappingFieldChange}
        lang={lang}
      />
    </div>
  );
}
