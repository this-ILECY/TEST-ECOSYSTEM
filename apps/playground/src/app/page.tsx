import { colors } from "@lx/ecosystem";
import "./tokens.css";

export default function Home() {
  return (
    <div
      style={{
        background: colors.primary,
        color: "white",
        padding: 30
      }}
    >
      Hello LX!
      {/* <div
        style={{
          background: "var(--lx-primary)"
        }}
      ></div> */}
    </div>
  );
}