import { paymentProxy } from "@x402/next";
import { x402ResourceServer, HTTPFacilitatorClient } from "@x402/core/server";
import { ExactEvmScheme } from "@x402/evm/exact/server";

const WALLET_ADDRESS =
  process.env.PAY_TO_ADDRESS || "0xe53cf11c367390122af3431b7c47d323f9ccbf38";
const FACILITATOR_URL =
  process.env.FACILITATOR_URL || "https://facilitator.payai.network";
const NETWORK = (process.env.NETWORK || "eip155:8453") as
  | "eip155:8453"
  | "eip155:84532";

const facilitatorClient = new HTTPFacilitatorClient({ url: FACILITATOR_URL });
const server = new x402ResourceServer(facilitatorClient);
server.register(NETWORK, new ExactEvmScheme());

export const proxy = paymentProxy(
  {
    "/api/ascii": {
      accepts: [
        {
          scheme: "exact",
          price: "$0.05",
          network: NETWORK,
          payTo: WALLET_ADDRESS,
        },
      ],
      description:
        "Convert image to ASCII art. Body: { image: base64, width?: 80, charset?: 'standard' }",
      mimeType: "application/json",
    },
    "/api/braille": {
      accepts: [
        {
          scheme: "exact",
          price: "$0.05",
          network: NETWORK,
          payTo: WALLET_ADDRESS,
        },
      ],
      description:
        "Convert image to Braille Unicode art. Body: { image: base64, width?: 80, threshold?: 128 }",
      mimeType: "application/json",
    },
    "/api/color-ascii": {
      accepts: [
        {
          scheme: "exact",
          price: "$0.10",
          network: NETWORK,
          payTo: WALLET_ADDRESS,
        },
      ],
      description:
        "Convert image to ANSI-colored ASCII art for terminals. Body: { image: base64, width?: 60, charset?: 'standard' }",
      mimeType: "application/json",
    },
    "/api/pixelate": {
      accepts: [
        {
          scheme: "exact",
          price: "$0.05",
          network: NETWORK,
          payTo: WALLET_ADDRESS,
        },
      ],
      description:
        "Pixelate an image and return as base64 PNG. Body: { image: base64, pixelSize?: 8, colors?: 16 }",
      mimeType: "application/json",
    },
    "/api/unicode-block": {
      accepts: [
        {
          scheme: "exact",
          price: "$0.10",
          network: NETWORK,
          payTo: WALLET_ADDRESS,
        },
      ],
      description:
        "Convert image to Unicode block art with ANSI color. Body: { image: base64, width?: 60 }",
      mimeType: "application/json",
    },
    "/api/text-banner": {
      accepts: [
        {
          scheme: "exact",
          price: "$0.05",
          network: NETWORK,
          payTo: WALLET_ADDRESS,
        },
      ],
      description:
        "Convert text to ASCII art banner using FIGlet. Body: { text: 'hello', font?: 'Slant' }",
      mimeType: "application/json",
    },
    "/api/list": {
      accepts: [
        {
          scheme: "exact",
          price: "$0.00",
          network: NETWORK,
          payTo: WALLET_ADDRESS,
        },
      ],
      description: "List all available endpoints with pricing.",
      mimeType: "application/json",
    },
  },
  server
);

export const config = { matcher: ["/api/:path*"] };
