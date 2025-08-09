import { useWallet } from "@solana/wallet-adapter-react";
import { useEffect } from "react";
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui";

import { useCreateMutation } from "@/lib/api";
import { useAccessToken } from "@/lib/api";

export const useWalletConnect = () => {
  const { setAccessToken, getAccessToken, removeAccessToken } =
    useAccessToken();

  const { mutateAsync } = useCreateMutation("login");

  const message = "Authentification Samov" + new Date().toISOString();

  const { publicKey, signMessage, disconnect } = useWallet();

  useEffect(() => {
    const sign = async () => {
      const accessToken = getAccessToken();

      if (publicKey?.toBase58() && signMessage && !accessToken) {
        
        try {
          console.log("Wallet connecté :", publicKey.toBase58());

          const encodedMessage = new TextEncoder().encode(message);

          const signature = await signMessage(encodedMessage);

          const signatureBase64 = Buffer.from(signature).toString("base64");

          await mutateAsync({
            public_key: publicKey.toBase58(),
            message,
            signature: signatureBase64,
          }).then((data) => {
            setAccessToken(data["access_token"]);
            
          });

          
        } catch (error) {
          console.error("Erreur de signature :", error);
          // Déconnexion du wallet si la signature échoue
          disconnect();
        }
      }

      if (!publicKey?.toBase58() && !signMessage) {
        removeAccessToken();
      }
    };

    sign();
  }, [publicKey]);
};
