import { useState } from "react";

import Button from "./components/Button";
import Card from "./components/Card";
import Input from "./components/Input";
import Badge from "./components/Badge";
import Alert from "./components/Alert";
import Modal from "./components/Modal";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [showAlert, setShowAlert] = useState(true);
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Reusable Component Library Demo</h1>

      <hr />

      {/* BUTTON COMPONENT */}
      <h2>Button Component</h2>

      <Button
        variant="primary"
        size="small"
        onClick={() => alert("Small Button Clicked")}
      >
        Small Button
      </Button>

      <Button
        variant="primary"
        size="medium"
        onClick={() => alert("Medium Button Clicked")}
      >
        Medium Button
      </Button>

      <Button
        variant="secondary"
        size="large"
        onClick={() => alert("Large Button Clicked")}
      >
        Large Button
      </Button>

      <Button
        disabled={true}
      >
        Disabled Button
      </Button>

      <hr />

      {/* INPUT COMPONENT */}
      <h2>Input Component</h2>

      <Input
        label="Name"
        placeholder="Enter your name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <Input
        label="Email"
        placeholder="Enter email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={
          email && !email.includes("@")
            ? "Invalid Email"
            : ""
        }
      />

      <p>Name: {name}</p>
      <p>Email: {email}</p>

      <hr />

      {/* BADGE COMPONENT */}
      <h2>Badge Component</h2>

      <Badge
        text="Success"
        color="green"
      />

      <Badge
        text="Warning"
        color="orange"
      />

      <Badge
        text="Error"
        color="red"
      />

      <hr />

      {/* ALERT COMPONENT */}
      <h2>Alert Component</h2>

      {showAlert && (
        <>
          <Alert
            type="success"
            message="Data Saved Successfully"
            onClose={() => setShowAlert(false)}
          />

          <Alert
            type="warning"
            message="Please Check Inputs"
            onClose={() => alert("Warning Closed")}
          />

          <Alert
            type="error"
            message="Something Went Wrong"
            onClose={() => alert("Error Closed")}
          />
        </>
      )}

      <hr />

      {/* CARD COMPONENT */}
      <h2>Card Component</h2>

      <Card
        title="React Developer"
        footer="Footer Content"
      >
        <p>
          This content is passed through
          children prop.
        </p>

        <Button
          variant="primary"
          size="small"
          onClick={() => alert("Inside Card")}
        >
          Apply Now
        </Button>
      </Card>

      <hr />

      {/* MODAL COMPONENT */}
      <h2>Modal Component</h2>

      <Button
        variant="primary"
        size="medium"
        onClick={() => setShowModal(true)}
      >
        Open Modal
      </Button>

      <Modal
        isOpen={showModal}
        title="User Information"
        onClose={() => setShowModal(false)}
      >
        <h3>Welcome</h3>
        <p>This is reusable modal content.</p>

        <Button
          variant="secondary"
          size="small"
          onClick={() => setShowModal(false)}
        >
          Close Modal
        </Button>
      </Modal>
    </div>
  );
}

export default App;