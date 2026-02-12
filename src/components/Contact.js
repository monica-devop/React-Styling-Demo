import React from "react";
import styled from "styled-components";

const ContactSection = styled.section`
  background: linear-gradient(135deg, #2c5364, #203a43);
  padding: 80px 20px;
  text-align: center;
  color: white;
`;

const Form = styled.form`
  max-width: 600px;
  margin: auto;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  margin: 15px 0;
  border-radius: 8px;
  border: none;
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 12px;
  margin: 15px 0;
  border-radius: 8px;
  border: none;
`;

const Button = styled.button`
  padding: 12px 30px;
  background-color: #00d4ff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: #0096c7;
  }
`;

function Contact() {
  return (
    <ContactSection id="contact">
      <h2>Contact Us</h2>
      <Form>
        <Input type="text" placeholder="Your Name" />
        <Input type="email" placeholder="Your Email" />
        <TextArea rows="4" placeholder="Your Message" />
        <Button type="submit">Send Message</Button>
      </Form>
    </ContactSection>
  );
}

export default Contact;