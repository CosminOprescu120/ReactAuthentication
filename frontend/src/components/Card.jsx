import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Card.css";
import grayCardImage from "../images/gray-lines.png";
import blueOval from "../images/oval.png";

export const Card = () => {
  const yyRef = useRef(null);
  const cvcRef = useRef(null);
  const [cardDetails, setCardDetails] = useState({
    number: "",
    name: "",
    expDate: { mm: "", yy: "" },
    cvc: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    number: "",
    mm: "",
    yy: "",
    cvc: "",
  });

  const [isConfirmed, setIsConfirmed] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const navigate = useNavigate();

  const handleCardNumber = e => {
    let value = e.target.value;
    value = value.replace(/[\s\D]/g, "");
    value = value.replace(/(\d{4})/g, "$1 ").trim();
    setCardDetails(prev => ({ ...prev, number: value }));
  };

  const handleCardHolderName = e => {
    let value = e.target.value;
    value = value.replace(/[^A-Za-z\s-]/g, "");
    setCardDetails(prevDetails => {
      return { ...prevDetails, name: value };
    });
  };

  const handleExpDateMM = e => {
    let value = e.target.value;
    if (Number(value) <= 12) {
      setCardDetails(prev => ({
        ...prev,
        expDate: {
          ...prev.expDate,
          mm: value,
        },
      }));
    } else {
      e.target.value = value[0];
      yyRef.current?.focus();
    }
  };

  const BlurMM = e => {
    let value = e.target.value;
    if (value === "00") value = "";
    if (value > 0 && value <= 9) value = "0" + Number(value);
    setCardDetails(prev => ({
      ...prev,
      expDate: {
        ...prev.expDate,
        mm: value,
      },
    }));
  };

  const handleExpDateYY = e => {
    let value = e.target.value;
    if (value.length >= 2) cvcRef.current?.focus();
    setCardDetails(prev => ({
      ...prev,
      expDate: {
        ...prev.expDate,
        yy: e.target.value,
      },
    }));
  };

  const handleCVC = e => {
    let value = e.target.value;
    value = value.replace(/[\s\D]/g, "");
    setCardDetails(prev => ({ ...prev, cvc: value }));
  };

  const validate = () => {
    const CantBeBlank = "Can't be blank";
    let newError = {
      name: "",
      number: "",
      cvc: "",
      mm: "",
      yy: "",
    };

    if (cardDetails.number.length < 19)
      newError.number = "Number is incomplete";
    if (cardDetails.cvc.length < 3) newError.cvc = "CVC is incomplete";
    if (!cardDetails.name.trim()) newError.name = CantBeBlank;
    if (!cardDetails.number.trim()) newError.number = CantBeBlank;
    if (!cardDetails.expDate.mm.trim()) newError.mm = CantBeBlank;
    if (!cardDetails.expDate.yy.trim()) newError.yy = CantBeBlank;
    if (!cardDetails.cvc.trim()) newError.cvc = "Can't be blank";

    setErrors(newError);

    //returns 1 if no errors returns 0 if errors exist
    const isValid = !Object.values(newError).some(error => error !== ""); //can work with every instead of some
    if (isValid) {
      setIsConfirmed(true);
    }
    return isValid;
  };

  const resetForm = () => {
    setCardDetails({
      number: "",
      name: "",
      expDate: { mm: "", yy: "" },
      cvc: "",
    });
  };
  const handleSubmit = async () => {
    const isValid = validate();
    if (!isValid) return;
    try {
      console.log(cardDetails);
      const response = await fetch("http://localhost:5000/api/cards", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(cardDetails),
      });

      if (response.ok) {
        setIsConfirmed(true);
      } else {
        throw new Error(
          `Server returned ${response.status}: ${response.statusText}`
        );
      }
    } catch (error) {
      setSubmissionError(error.message);
      console.error("Error saving card details:", error);
    }
  };
  return (
    <div className="flex">
      <div className="left-column">
        <div className="colored-card">
          <div className="circles">
            <div className="white-circle"></div>
            <div className="opaque-circle"></div>
          </div>
          <div className="card-number">
            {cardDetails.number || "0000 0000 0000 0000"}
          </div>
          <div className="bottom-card">
            <div className="card-name">
              {cardDetails.name || "JANE APPLESEED"}
            </div>
            <div className="exp-date">
              {`${cardDetails.expDate.mm || "00"}/${
                cardDetails.expDate.yy || "00"
              }`}
            </div>
          </div>
        </div>
        <div className="gray-card">
          <div className="black-bar"></div>
          <div className="gray-bar">{cardDetails.cvc || "000"}</div>
          <img src={grayCardImage} className="gray-card-img" alt=""></img>
        </div>
      </div>
      {!isConfirmed ? (
        <div className="right-column">
          <div className="input-group">
            <div className="right-column-bold-text">CARDHOLDER NAME</div>
            <input
              className={`input-text-big ${errors.name ? "input-error" : ""}`}
              type="text"
              placeholder="e.g. Jane Appleseed"
              value={cardDetails.name}
              onChange={handleCardHolderName}
            />
            {errors.name && <div className="display-error">{errors.name}</div>}
          </div>

          <div className="input-group">
            <div className="right-column-bold-text">CARD NUMBER</div>
            <input
              className={`input-text-big ${errors.number ? "input-error" : ""}`}
              type="text"
              placeholder="e.g. 1234 5678 9123 0000"
              value={cardDetails.number}
              onChange={handleCardNumber}
              maxLength={19}
            />
            {errors.number && (
              <div className="display-error">{errors.number}</div>
            )}
          </div>

          <div className="flex-bottom-card">
            <div className="left-col-text">
              <div className="right-column-bold-text">EXP. DATE (MM/YY)</div>
              <div className="flex-bottom-card">
                <div className="input-group">
                  <input
                    className={`input-text-small ${
                      errors.mm ? "input-error" : ""
                    }`}
                    placeholder="MM"
                    value={cardDetails.expDate.mm}
                    onChange={handleExpDateMM}
                    onBlur={BlurMM}
                    maxLength={2}
                  />
                  {errors.mm && (
                    <div className="display-error">{errors.mm}</div>
                  )}
                </div>
                <div className="input-group">
                  <input
                    id="exp-yy"
                    ref={yyRef}
                    className={`input-text-small ${
                      errors.yy ? "input-error" : ""
                    }`}
                    placeholder="YY"
                    value={cardDetails.expDate.yy}
                    onChange={handleExpDateYY}
                    maxLength={2}
                  />
                  {errors.yy && (
                    <div className="display-error">{errors.yy}</div>
                  )}
                </div>
              </div>
            </div>
            <div className="right-col-text">
              <div className="input-group">
                <div className="right-column-bold-text">CVC</div>
                <input
                  className={`input-text-small-CVC ${
                    errors.cvc ? "input-error" : ""
                  }`}
                  ref={cvcRef}
                  placeholder="e.g. 123"
                  value={cardDetails.cvc}
                  onChange={handleCVC}
                  maxLength={3}
                />
                {errors.cvc && (
                  <div className="display-error">{errors.cvc}</div>
                )}
              </div>
            </div>
          </div>

          <button className="confirm-button" onClick={handleSubmit}>
            Confirm
          </button>
        </div>
      ) : (
        <div className="right-column center">
          <img src={blueOval} className="gray-card-img" alt="Success" />
          <div className="right-col-header-text">THANK YOU!</div>
          <div className="right-col-gray-text">
            We've added your card details
          </div>
          <button
            className="confirm-button"
            onClick={() => {
              setIsConfirmed(false);
              resetForm();
            }}
          >
            Continue
          </button>
        </div>
      )}
      <button onClick={() => navigate("/cards")} className="view-cards-button">
        View All Cards
      </button>
    </div>
  );
};
