import React, { useContext } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { ProductContext } from '../context/ProductContext';

const ProductSchema = Yup.object().shape({
  name: Yup.string().required('Required').min(2, 'Too short'),
  price: Yup.number().required('Required').positive('Must be positive'),
  category: Yup.string().required('Required'),
  description: Yup.string().max(500)
});

export default function AddProductForm() {
  const { addProduct } = useContext(ProductContext);

  return (
    <div>
      <h2>Add Product</h2>
      <Formik
        initialValues={{ name: '', price: '', category: '', description: '' }}
        validationSchema={ProductSchema}
        onSubmit={async (values, { setSubmitting, resetForm, setStatus }) => {
          setSubmitting(true);
          const payload = {
            name: values.name,
            price: Number(values.price),
            category: values.category,
            description: values.description
          };
          const result = await addProduct(payload);
          if (result.success) {
            setStatus({ success: 'Product added successfully' });
            resetForm();
          } else {
            setStatus({ error: result.message || 'Failed to add' });
          }
          setSubmitting(false);
        }}
      >
        {({ isSubmitting, status }) => (
          <Form>
            {status?.success && <div className="alert alert-success">{status.success}</div>}
            {status?.error && <div className="alert alert-danger">{status.error}</div>}

            <div className="mb-3">
              <label className="form-label">Name</label>
              <Field name="name" className="form-control" />
              <div className="text-danger small"><ErrorMessage name="name" /></div>
            </div>

            <div className="mb-3">
              <label className="form-label">Price (₹)</label>
              <Field name="price" type="number" step="0.01" className="form-control" />
              <div className="text-danger small"><ErrorMessage name="price" /></div>
            </div>

            <div className="mb-3">
              <label className="form-label">Category</label>
              <Field name="category" className="form-control" />
              <div className="text-danger small"><ErrorMessage name="category" /></div>
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <Field name="description" as="textarea" className="form-control" rows="3" />
              <div className="text-danger small"><ErrorMessage name="description" /></div>
            </div>

            <button className="btn btn-success" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Adding...' : 'Add Product'}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
