import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, I18nProvider, ToastProvider } from '@mabesi/react-components';
import { LanguageProvider } from './contexts/LanguageContext';
import { SiteLayout } from './site/SiteLayout';
import { HomePage } from './site/HomePage';
import { ComponentsPage } from './site/ComponentsPage';
import { ComponentPage } from './site/ComponentPage';
import { NotFoundPage } from './site/NotFoundPage';
import DynamicFormPage from './pages/DynamicFormPage';
import DataTablePage from './pages/DataTablePage';
import ModalPage from './pages/ModalPage';
import { ButtonPage } from './pages/ButtonPage';
import { TabsPage } from './pages/TabsPage';
import { CardPage } from './pages/CardPage';
import { BadgePage } from './pages/BadgePage';
import { AvatarPage } from './pages/AvatarPage';
import { TooltipPage } from './pages/TooltipPage';
import { AlertPage } from './pages/AlertPage';
import { InputPage } from './pages/InputPage';
import { SelectPage } from './pages/SelectPage';
import { CheckboxPage } from './pages/CheckboxPage';
import { SpinnerPage } from './pages/SpinnerPage';
import { AccordionPage } from './pages/AccordionPage';
import { ToastPage } from './pages/ToastPage';
import { SwitchPage } from './pages/SwitchPage';
import { SkeletonPage } from './pages/SkeletonPage';
import { BreadcrumbPage } from './pages/BreadcrumbPage';
import { DrawerPage } from './pages/DrawerPage';
import { ProgressPage } from './pages/ProgressPage';
import SectionPage from './pages/SectionPage';
import './App.css';

function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL}>
            <LanguageProvider>
                <ThemeProvider defaultTheme="modern">
                    <I18nProvider defaultLocale="en">
                        <ToastProvider>
                            <SiteLayout>
                                <Routes>
                                    <Route path="/" element={<HomePage />} />
                                    <Route path="/components" element={<ComponentsPage />} />

                                    <Route path="/dynamicform" element={<ComponentPage slug="dynamicform"><DynamicFormPage /></ComponentPage>} />
                                    <Route path="/datatable" element={<ComponentPage slug="datatable"><DataTablePage /></ComponentPage>} />
                                    <Route path="/modal" element={<ComponentPage slug="modal"><ModalPage /></ComponentPage>} />
                                    <Route path="/button" element={<ComponentPage slug="button"><ButtonPage /></ComponentPage>} />
                                    <Route path="/card" element={<ComponentPage slug="card"><CardPage /></ComponentPage>} />
                                    <Route path="/tabs" element={<ComponentPage slug="tabs"><TabsPage /></ComponentPage>} />
                                    <Route path="/badge" element={<ComponentPage slug="badge"><BadgePage /></ComponentPage>} />
                                    <Route path="/avatar" element={<ComponentPage slug="avatar"><AvatarPage /></ComponentPage>} />
                                    <Route path="/tooltip" element={<ComponentPage slug="tooltip"><TooltipPage /></ComponentPage>} />
                                    <Route path="/alert" element={<ComponentPage slug="alert"><AlertPage /></ComponentPage>} />
                                    <Route path="/input" element={<ComponentPage slug="input"><InputPage /></ComponentPage>} />
                                    <Route path="/select" element={<ComponentPage slug="select"><SelectPage /></ComponentPage>} />
                                    <Route path="/checkbox" element={<ComponentPage slug="checkbox"><CheckboxPage /></ComponentPage>} />
                                    <Route path="/spinner" element={<ComponentPage slug="spinner"><SpinnerPage /></ComponentPage>} />
                                    <Route path="/accordion" element={<ComponentPage slug="accordion"><AccordionPage /></ComponentPage>} />
                                    <Route path="/toast" element={<ComponentPage slug="toast"><ToastPage /></ComponentPage>} />
                                    <Route path="/switch" element={<ComponentPage slug="switch"><SwitchPage /></ComponentPage>} />
                                    <Route path="/skeleton" element={<ComponentPage slug="skeleton"><SkeletonPage /></ComponentPage>} />
                                    <Route path="/breadcrumb" element={<ComponentPage slug="breadcrumb"><BreadcrumbPage /></ComponentPage>} />
                                    <Route path="/drawer" element={<ComponentPage slug="drawer"><DrawerPage /></ComponentPage>} />
                                    <Route path="/progress" element={<ComponentPage slug="progress"><ProgressPage /></ComponentPage>} />
                                    <Route path="/section" element={<ComponentPage slug="section"><SectionPage /></ComponentPage>} />
                                    <Route path="*" element={<NotFoundPage />} />
                                </Routes>
                            </SiteLayout>
                        </ToastProvider>
                    </I18nProvider>
                </ThemeProvider>
            </LanguageProvider>
        </BrowserRouter>
    );
}

export default App;
