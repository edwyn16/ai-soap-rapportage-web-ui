import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "../../components/layout/AppLayout";
import NotFoundPage from "../../pages/NotFoundPage";
import DashboardPage from "../../pages/DashboardPage";
import ClientDetailPage from "../../pages/ClientDetailPage";
import ReportReviewPage from "../../pages/ReportReviewPage";
import AiOutputDetailPage from "../../pages/AiOutputDetailPage";
import ApprovalPage from "../../pages/ApprovalPage";

const router = createBrowserRouter([
    {
        path: '/',
        element: <AppLayout />,
        errorElement: <NotFoundPage />,
        children: [
            {
                index: true,
                element: <DashboardPage />
            },
            {
                path: 'clients/:clientId',
                element: <ClientDetailPage />
            },
            {
                path: 'clients/:clientId/reports/:reportId/review',
                element: <ReportReviewPage />
            },
            {
                path: 'clients/:clientId/reports/:reportId/ai-output/:sectionKey',
                element: <AiOutputDetailPage />
            },
            {
                path: 'clients/:clientId/reports/:reportId/approval',
                element: <ApprovalPage />
            },
        ]
    }
])

export const AppRouter = () => {
    return <RouterProvider router={router} />
}