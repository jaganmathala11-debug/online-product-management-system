import { useState } from 'react';
import Modal from './Modal.jsx';
import ProductImage from './ProductImage.jsx';
import { formatCategory, toCategorySlug } from '../utils/productHelpers.js';

const EMPTY_FORM = {
  title: '',
  description: '',
  category: '',
  price: '',
  stock: '',
  rating: '',
  thumbnail: '',
};

// Inputs work with text, so numbers are converted to strings here.
function getInitialValues(product) {
  if (!product) return EMPTY_FORM;

  return {
    title: product.title,
    description: product.description,
    category: formatCategory(product.category),
    price: String(product.price),
    stock: String(product.stock),
    rating: product.rating ? String(product.rating) : '',
    thumbnail: product.thumbnail || '',
  };
}

function isWebAddress(text) {
  try {
    return ['http:', 'https:'].includes(new URL(text).protocol);
  } catch {
    return false;
  }
}

// Returns an object such as { price: 'Enter a price above 0.' }. Empty means valid.
function validate(values) {
  const errors = {};
  const price = Number(values.price);
  const stock = Number(values.stock);
  const rating = Number(values.rating);

  if (!values.title.trim()) errors.title = 'Enter a product name.';
  if (!values.description.trim()) errors.description = 'Enter a description.';
  if (!values.category.trim()) errors.category = 'Choose or type a category.';
  if (!values.price || !(price > 0)) errors.price = 'Enter a price above 0.';
  if (values.stock === '' || !Number.isInteger(stock) || stock < 0) {
    errors.stock = 'Enter a whole number, 0 or more.';
  }
  if (values.rating && !(rating >= 0 && rating <= 5)) errors.rating = 'Enter a rating from 0 to 5.';
  if (values.thumbnail.trim() && !isWebAddress(values.thumbnail.trim())) {
    errors.thumbnail = 'Enter a full link that starts with https://';
  }

  return errors;
}

// Label, input and error message for one form field.
function Field({ label, name, error, hint, className = '', children }) {
  return (
    <div className={`field ${error ? 'invalid' : ''} ${className}`}>
      <label htmlFor={name}>
        {label}
        {hint && <span className="field-hint">{hint}</span>}
      </label>
      {children}
      {error && (
        <p className="field-error" id={`${name}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

// Used for both adding (no product given) and editing (product given).
function ProductForm({ product, categories, onSave, onClose }) {
  const [values, setValues] = useState(() => getInitialValues(product));
  const [errors, setErrors] = useState({});
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  const isEditing = Boolean(product);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: undefined });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const foundErrors = validate(values);
    setErrors(foundErrors);

    const firstInvalidField = Object.keys(foundErrors)[0];
    if (firstInvalidField) {
      form.elements[firstInvalidField].focus();
      return;
    }

    setSaving(true);
    setSaveError('');
    try {
      await onSave({
        title: values.title.trim(),
        description: values.description.trim(),
        category: toCategorySlug(values.category),
        price: Number(values.price),
        stock: Number(values.stock),
        rating: Number(values.rating),
        thumbnail: values.thumbnail.trim(),
      });
    } catch (problem) {
      // Keep the form open so nothing the user typed is lost.
      setSaveError(problem.message);
      setSaving(false);
    }
  }

  // Props shared by every input in the form.
  function inputProps(name) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: handleChange,
      'aria-invalid': Boolean(errors[name]),
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    };
  }

  return (
    <Modal title={isEditing ? 'Edit product' : 'Add product'} onClose={onClose} busy={saving} size="large">
      <form onSubmit={handleSubmit} noValidate>
        <div className="modal-body form-grid">
          <Field label="Product name" name="title" error={errors.title} className="wide">
            <input type="text" {...inputProps('title')} autoFocus />
          </Field>

          <Field label="Description" name="description" error={errors.description} className="wide">
            <textarea rows={3} {...inputProps('description')} />
          </Field>

          <Field label="Category" name="category" error={errors.category} className="wide">
            <input
              type="text"
              list="category-options"
              autoComplete="off"
              placeholder="Choose one or type a new one"
              {...inputProps('category')}
            />
            <datalist id="category-options">
              {categories.map((category) => (
                <option key={category} value={formatCategory(category)} />
              ))}
            </datalist>
          </Field>

          <div className="number-fields wide">
            <Field label="Price (₹)" name="price" error={errors.price}>
              <input type="number" min="0" step="0.01" inputMode="decimal" {...inputProps('price')} />
            </Field>

            <Field label="Stock" name="stock" error={errors.stock}>
              <input type="number" min="0" step="1" inputMode="numeric" {...inputProps('stock')} />
            </Field>

            <Field label="Rating" hint="Optional" name="rating" error={errors.rating}>
              <input
                type="number"
                min="0"
                max="5"
                step="0.1"
                inputMode="decimal"
                {...inputProps('rating')}
              />
            </Field>
          </div>

          <div className="image-field wide">
            <span className="image-preview">
              <ProductImage src={values.thumbnail.trim()} alt="preview" />
            </span>
            <Field label="Image link" hint="Optional" name="thumbnail" error={errors.thumbnail}>
              <input type="url" placeholder="https://" {...inputProps('thumbnail')} />
            </Field>
          </div>
        </div>

        {saveError && (
          <p className="form-error" role="alert">
            {saveError}
          </p>
        )}

        <div className="modal-actions">
          <button type="button" className="button secondary" onClick={onClose} disabled={saving}>
            Cancel
          </button>
          <button type="submit" className="button primary" disabled={saving}>
            {saving ? 'Saving…' : isEditing ? 'Save changes' : 'Add product'}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default ProductForm;
