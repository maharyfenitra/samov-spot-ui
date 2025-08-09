import { useWallet } from "@solana/wallet-adapter-react";
import { useEffect } from "react";
import { WalletMultiButton , } from "@solana/wallet-adapter-react-ui";

export function WalletConnect() {

  const message = "Authentification Samov Spot " + new Date().toISOString();

  const { publicKey, signMessage, disconnect } = useWallet();

  useEffect(() => {
    const sign = async () => {
      if (!publicKey || !signMessage) return;

      try {
        console.log("Wallet connecté :", publicKey.toBase58());

        const encodedMessage = new TextEncoder().encode(message);
        const signature = await signMessage(encodedMessage);

        const signatureBase64 = Buffer.from(signature).toString("base64");

        console.log("Signature réussie :", signatureBase64);
      } catch (error) {
        console.error("Erreur de signature :", error);
        // Déconnexion du wallet si la signature échoue
        disconnect();
      }
    };

    sign();
  }, [publicKey]);
    

  return <WalletMultiButton />;
}
