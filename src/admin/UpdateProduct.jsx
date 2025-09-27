import React from "react";
import Col from "react-bootstrap/esm/Col";
import Container from "react-bootstrap/esm/Container";
import Row from "react-bootstrap/esm/Row";
import Adminmenu from "../assets/Adminmenu";
import Form from "react-bootstrap/Form";
import { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import { useAuth } from "../context/auth";
import { useNavigate, useParams } from "react-router-dom";

function UpdateProduct() {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [description, setDescription] = useState("");
  const [photo, setPhoto] = useState("");
  const [id, setId] = useState(null);
  const params = useParams();
  console.log(params);
  const [auth] = useAuth();
  let navigate = useNavigate();

  function getcategories() {
    fetch("https://ecommback-wmlf.onrender.com/category/all-categories").then(
      (res1) => {
        res1.json().then((res2) => {
          console.log(res2);
          setCategories(res2.categories);
        });
      }
    );
  }
  useEffect(() => {
    getcategories();
  }, []);

  function getsingleprod() {
    fetch(
      `https://ecommback-wmlf.onrender.com/product/single-product/${params.slug}`
    ).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        setName(res2.product.name);
        setPrice(res2.product.price);
        setQuantity(res2.product.quantity);
        setDescription(res2.product.description);
        setId(res2.product._id);
        setCategory(res2.product.category._id);
      });
    });
  }
  useEffect(() => {
    getsingleprod();
  }, []);

  function delprod(id) {
    fetch(`https://ecommback-wmlf.onrender.com/product/delete-product/${id}`, {
      method: "delete",
      headers: {
        authorization: auth?.token,
      },
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        navigate("/dashboard/admin/products");
      });
    });
  }

  function editprod(e) {
    e.preventDefault();
    let prod = new FormData();
    prod.append("name", name);
    prod.append("price", price);
    prod.append("quantity", quantity);
    prod.append("description", description);
    prod.append("category", category);
    prod.append("photo", photo);
    console.log(prod);
    fetch(`https://ecommback-wmlf.onrender.com/product/update-product/${id}`, {
      method: "put",
      headers: {
        authorization: auth?.token,
      },
      body: prod,
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2);
        navigate("/dashboard/admin/products");
      });
    });
  }

  return (
    <div>
      <Container>
        <Row>
          <Col md={3}>
            <Adminmenu />
          </Col>
          <Col md={9}>
            <form
              className="w-50 mx-auto d-block my-4 text-center"
              onSubmit={editprod}
            >
              <h3 className="text-center my-3">Edit Product Information</h3>
              <Form.Select
                aria-label="Default select example"
                className="mb-3"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>---select category---</option>
                {categories.map((c, i) => {
                  return (
                    <option key={i} value={c._id}>
                      {c.name}
                    </option>
                  );
                })}
              </Form.Select>
              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput1"
              >
                <Form.Control
                  type="text"
                  placeholder="Enter Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Form.Group>
              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput2"
              >
                <Form.Control
                  type="text"
                  placeholder="Enter Price"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </Form.Group>
              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput3"
              >
                <Form.Control
                  type="text"
                  placeholder="Enter Quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </Form.Group>
              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput4"
              >
                <Form.Control
                  type="text"
                  placeholder="Enter Description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </Form.Group>
              <Form.Group
                className="mb-3"
                controlId="exampleForm.ControlInput5"
              >
                <Form.Control
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={(e) => setPhoto(e.target.files[0])}
                />
              </Form.Group>
              <Button type="submit" className="my-3">
                {" "}
                Edit Product{" "}
              </Button>
              <Button
                className="my-3 ms-3"
                variant="danger"
                onClick={() => delprod(id)}
              >
                {" "}
                Delete Product{" "}
              </Button>
            </form>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default UpdateProduct;
