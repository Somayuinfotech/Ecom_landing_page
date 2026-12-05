import React from "react";
import { Routes, Route } from "react-router";
import { SiteLayout } from "./components/layout/SiteLayout";
import { HomePage } from "./pages/HomePage";
import { PlatformPage } from "./pages/PlatformPage";
import { ShowcasePage } from "./pages/ShowcasePage";
import { SolutionPage } from "./pages/SolutionPage";
import { PricingPage } from "./pages/PricingPage";
import { ResourcesPage } from "./pages/ResourcesPage";
import { GuidePage } from "./pages/GuidePage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { FaqsPage } from "./pages/FaqsPage";
import { BookDemoPage } from "./pages/BookDemoPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="platform" element={<PlatformPage />} />
        <Route path="showcase" element={<ShowcasePage />} />
        <Route path="solutions/:slug" element={<SolutionPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="resources" element={<ResourcesPage />} />
        <Route path="resources/:slug" element={<GuidePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="faqs" element={<FaqsPage />} />
        <Route path="book-a-demo" element={<BookDemoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
