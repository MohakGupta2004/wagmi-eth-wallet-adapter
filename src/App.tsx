import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './App.css'
import Ethsend from './Ethsend.tsx'
import { useAccount, WagmiProvider } from 'wagmi'
import { config } from './config.ts'
import { Account } from './account.tsx'
import { WalletOptions } from './wallet-options.tsx'
import ProtectedRoute from './ProtectedRoute.tsx'


function ConnectWallet() {
  const { isConnected } = useAccount()
  if (isConnected) return <Account />
  return <WalletOptions />
}

const queryClient = new QueryClient()
function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <WagmiProvider config={config}>
          <ConnectWallet />
          <ProtectedRoute>
            <Ethsend />
          </ProtectedRoute>
        </WagmiProvider>
      </QueryClientProvider >
    </>
  )
}

export default App
