import {useEffect, useState} from "react";
import { Container, Row, Col, Card, Badge, ListGroup } from "react-bootstrap";
import { apiEntry } from "./home";

function Messages(){
  const [messages,setMessages]= useState([])
  useEffect(()=>{
    fetch(apiEntry).then(res=>res.json())
    .then(data=>{
      if(data.success){
        setMessages(data.result)
      }
      else{
        alert("An error occured")
        window.location.reload()
      }
      
    })
    .catch(err=>{
      console.log(err.message)
       alert("An error occured")
        window.location.reload()
    })
  },[])
  return (
    <Container fluid className="bg-light min-vh-100 py-4">
      <Row className="justify-content-center">
        <Col xs={12} md={10} lg={8}>
          <h2 className="mb-4 text-center">Inbox Messages</h2>

          <ListGroup>
            {messages.map((msg, index) => (
              <Card key={index} className="mb-3 shadow-sm">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <Card.Title className="mb-1">
                        {msg.subject}{" "}
                        {!msg.read && (
                          <Badge bg="primary" className="ms-2">
                            New
                          </Badge>
                        )}
                      </Card.Title>
                      <Card.Subtitle className="mb-2 text-muted">
                        From: {msg.email}
                      </Card.Subtitle>
                    </div>

                    <small className="text-muted">{new Date(msg.createdAt).toDateString()}</small>
                  </div>

                  <Card.Text className="mt-3">{msg.message}</Card.Text>

                  <div className="text-end">
                    <Badge bg={msg.isRead ? "success" : "warning"}>
                      {msg.read ? "Read" : "Unread"}
                    </Badge>
                  </div>
                </Card.Body>
              </Card>
            ))}
          </ListGroup>
        </Col>
      </Row>
    </Container>
  );
}

export default Messages;