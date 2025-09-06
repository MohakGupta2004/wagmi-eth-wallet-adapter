import { useState } from "react"
import { parseEther } from "viem"
import { useSendTransaction } from "wagmi"

export default function Ethsend() {
  const [address, setAddress] = useState("")
  const { data: hash, sendTransaction } = useSendTransaction()

  async function handleSubmit() {
    try {
      console.log("INITIALIZING Transaction")
      sendTransaction({
        to: `0x${address}`,
        value: parseEther("0.01"),
      })
    } catch (err) {
      console.error("Transaction failed:", err)
    }
  }

  return (
    <div>
      <input
        type="text"
        placeholder="Paste Address.............."
        onChange={(e) => setAddress(e.target.value.trim())}
      />
      <button onClick={handleSubmit}>Submit</button>
      {hash && <p>Transaction hash: {hash}</p>}
    </div>
  )
}

