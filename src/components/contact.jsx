import React, { useState } from "react";
import { Container, Form, Button, Spinner } from "react-bootstrap";
import "./contact.css";
import { apiEntry } from "../pages/home";

function ContactForm() {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    message: ""
  });
  const [loading,setLoading]= useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setLoading(true),
    fetch(`${apiEntry}/add`, {
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(formData)
    }).then(res=>res.json())
    .then(data=>{
      if(data.success){
        alert(data.result)
        window.location.reload()
      }
      else{
        alert(data.result)
        window.location.reload()

      }
      setLoading(false)
    }).catch(err=>{
      console.log(err.message)
    })
  };

  return (
    <div id="contact" className="contact-wrapper">
      <Container className="d-flex justify-content-center align-items-center">
        <div className="contact-card">
          <h2 className="contact-title">Reach Out</h2>
          <p className="contact-subtitle">
        
          </p>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-4">
              <Form.Control
                type="email"
                name="email"
                placeholder="Your email address"
                value={formData.email}
                onChange={handleChange}
                className="modern-input"
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Control
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                className="modern-input"
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Control
                as="textarea"
                rows={5}
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                className="modern-input textarea"
                required
              />
            </Form.Group>

            <Button type="submit" className="modern-button w-100">
              Send Message
              { loading&&<Spinner size="sm" style={{marginLeft:"10px"}} animation="border"/>}
            </Button>
          </Form>
        </div>
      </Container>
    </div>
  );
}

export default ContactForm;
