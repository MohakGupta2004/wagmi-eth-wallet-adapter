import { useAccount } from "wagmi";

export default function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const { address } = useAccount()
  return <>
    {address && <>{children}</>}
  </>

}
