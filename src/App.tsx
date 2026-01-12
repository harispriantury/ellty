import { useState } from "react";
import "./App.css";
import Icon1 from "./assets/Varian1.png";
import Icon2 from "./assets/Varian2.png";
import Icon7 from "./assets/Varian7.png";
import Icon4 from "./assets/Varian4.png";

const textStyle = {
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 400,
  fontStyle: "normal", // 'Regular' di desain sama dengan 'normal' di CSS
  fontSize: "14px",
  lineHeight: "130%",
  letterSpacing: "0px",
  verticalAlign: "middle",
  // leading-trim: NONE biasanya tidak perlu ditulis di CSS karena defaultnya sudah NONE
};

const Varian1 = () => {
  return <img src={Icon1} />;
};
const Varian2 = () => {
  return <img src={Icon2} />;
};
const Varian7 = () => {
  return <img style={{ marginRight: "3px" }} width={28} src={Icon7} />;
};
const Varian4 = () => {
  return <img style={{ marginRight: "6px" }} width={23} src={Icon4} />;
};

function App() {
  const [keys, setKeys] = useState<number[]>([1, 1, 1, 1, 1, 1, 1, 1, 1]);
  const [keysF, setKeysF] = useState<number[]>([1, 1, 1, 1, 1, 1, 1, 1, 1]);
  const [bools, setBools] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
    false,
    false,
  ]);

  const handleHoverEnter = (key: number) => {
    const temp = [...keys];
    temp[key] = 1;
    setKeys(temp);

    const tempF = [...keysF];
    tempF[key] = 1;
    setKeysF(temp);
  };

  const handleHoverLeave = (key: number) => {
    const temp = [...keys];
    temp[key] = 0;
    setKeys(temp);

    const tempF = [...keysF];
    tempF[key] = 0;
    setKeysF(temp);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "370px",
          height: "326px",
          borderRadius: "6px",
          border: "1px solid #EEE",
          boxShadow: "0px 8px 15px 0px #1414141F, 0px 0px 4px 0px #1414141A",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          paddingTop: "10px",
        }}
        onMouseEnter={() => {
          handleHoverEnter(0);
        }}
        onMouseLeave={() => {
          handleHoverLeave(0);
        }}
      >
        <div
          style={{
            width: "370x",
            height: "42px",
            left: "30px",
            top: "20px",
            gap: "5px",
            paddingBlock: "8px",
            paddingRight: "15px",
            paddingLeft: "22px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          onClick={() => {
            const temp = [...bools];
            temp[0] = !temp[0];
            setBools(temp);
          }}
        >
          <label style={textStyle}>All Pages</label>
          {bools[0] ||
          (bools[1] &&
            bools[2] &&
            bools[3] &&
            bools[4] &&
            bools[5] &&
            bools[6]) ? (
            keysF[0] === 1 ? (
              <Varian4 />
            ) : (
              <Varian7 />
            )
          ) : keys[0] !== 1 ? (
            <Varian1 />
          ) : (
            <Varian2 />
          )}
          {}
        </div>
        <div>
          <hr
            style={{
              border: "none",
              height: "1px",
              backgroundColor: "#CDCDCD", // Warna garis
              margin: "1px 0",
              marginInline: "15px",
            }}
          />
        </div>
        <div
          style={{
            flex: 1,
            overflowY: "auto",
          }}
          className="hide-scrollbar"
        >
          {[1, 2, 3, 4, 5, 6].map((item: number) => {
            return (
              <div
                key={item}
                style={{
                  width: "370x",
                  height: "42px",
                  left: "30px",
                  top: "20px",
                  gap: "5px",
                  paddingBlock: "8px",
                  paddingRight: "15px",
                  paddingLeft: "22px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
                onMouseEnter={() => {
                  handleHoverEnter(item);
                }}
                onMouseLeave={() => {
                  handleHoverLeave(item);
                }}
                onClick={() => {
                  const temp = [...bools];
                  temp[item] = !temp[item];
                  setBools(temp);
                }}
              >
                <label style={textStyle}>Page {item}</label>
                {bools[item] ? (
                  keysF[item] === 1 ? (
                    <Varian4 />
                  ) : (
                    <Varian7 />
                  )
                ) : keys[item] !== 1 ? (
                  <Varian1 />
                ) : (
                  <Varian2 />
                )}
              </div>
            );
          })}
        </div>

        <div>
          <button
            className="button"
            style={{
              backgroundColor: "#FFCE22",
              borderRadius: "4px",
              width: "340px",
              height: "40px",
              marginInline: "15px",
              marginBlock: "10px",
              border: "0px solid white",
              ...textStyle,
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
