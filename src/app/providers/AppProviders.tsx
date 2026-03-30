import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactNode } from 'react'

type Props = {
    children: ReactNode
}

const queryClient = new QueryClient({
    defaultOptions: {
    queries: {
        refetchOnWindowFocus: false,
        retry: 1,
    },
    },
})

export const AppProviders = ({ children }: Props) => {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    )
}