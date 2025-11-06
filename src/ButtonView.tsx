import React from 'react';
import Button, { ButtonVariant, ButtonState, ButtonSize } from './Button';
import './ButtonView.css';

export default function ButtonView() {
  const variants: ButtonVariant[] = ["Primary", "Neutral", "Subtle"];
  const states: ButtonState[] = ["Default", "Hover", "Disabled"];
  const sizes: ButtonSize[] = ["Medium", "Small"];

  return (
    <div className="button-view">
      <div className="button-view-header">
        <h1>Button Component</h1>
        <p>Design System Button Component with all variants, states, and sizes</p>
      </div>

      {/* Variants Section */}
      <section className="button-section">
        <h2>Variants</h2>
        <div className="button-grid">
          {variants.map((variant) => (
            <div key={variant} className="button-group">
              <h3>{variant}</h3>
              <div className="button-examples">
                <Button
                  label="Button"
                  variant={variant}
                  state="Default"
                  size="Medium"
                />
                <Button
                  label="Button"
                  variant={variant}
                  state="Hover"
                  size="Medium"
                />
                <Button
                  label="Button"
                  variant={variant}
                  state="Disabled"
                  size="Medium"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sizes Section */}
      <section className="button-section">
        <h2>Sizes</h2>
        <div className="button-grid">
          {sizes.map((size) => (
            <div key={size} className="button-group">
              <h3>{size}</h3>
              <div className="button-examples">
                <Button
                  label="Button"
                  variant="Primary"
                  state="Default"
                  size={size}
                />
                <Button
                  label="Button"
                  variant="Neutral"
                  state="Default"
                  size={size}
                />
                <Button
                  label="Button"
                  variant="Subtle"
                  state="Default"
                  size={size}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Icons Section */}
      <section className="button-section">
        <h2>With Icons</h2>
        <div className="button-grid">
          <div className="button-group">
            <h3>Icon Start</h3>
            <div className="button-examples">
              <Button
                label="Button"
                variant="Primary"
                hasIconStart={true}
                size="Medium"
              />
              <Button
                label="Button"
                variant="Neutral"
                hasIconStart={true}
                size="Medium"
              />
              <Button
                label="Button"
                variant="Subtle"
                hasIconStart={true}
                size="Medium"
              />
            </div>
          </div>
          <div className="button-group">
            <h3>Icon End</h3>
            <div className="button-examples">
              <Button
                label="Button"
                variant="Primary"
                hasIconEnd={true}
                size="Medium"
              />
              <Button
                label="Button"
                variant="Neutral"
                hasIconEnd={true}
                size="Medium"
              />
              <Button
                label="Button"
                variant="Subtle"
                hasIconEnd={true}
                size="Medium"
              />
            </div>
          </div>
          <div className="button-group">
            <h3>Both Icons</h3>
            <div className="button-examples">
              <Button
                label="Button"
                variant="Primary"
                hasIconStart={true}
                hasIconEnd={true}
                size="Medium"
              />
              <Button
                label="Button"
                variant="Neutral"
                hasIconStart={true}
                hasIconEnd={true}
                size="Medium"
              />
              <Button
                label="Button"
                variant="Subtle"
                hasIconStart={true}
                hasIconEnd={true}
                size="Medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Section */}
      <section className="button-section">
        <h2>Interactive</h2>
        <div className="button-examples">
          <Button
            label="Click Me"
            variant="Primary"
            size="Medium"
            onClick={() => alert('Button clicked!')}
          />
          <Button
            label="Click Me"
            variant="Neutral"
            size="Medium"
            onClick={() => alert('Button clicked!')}
          />
          <Button
            label="Click Me"
            variant="Subtle"
            size="Medium"
            onClick={() => alert('Button clicked!')}
          />
        </div>
      </section>

      {/* All Combinations */}
      <section className="button-section">
        <h2>All Combinations</h2>
        <div className="button-combinations">
          {variants.map((variant) => (
            <div key={variant} className="button-variant-group">
              <h3>{variant} Variant</h3>
              {states.map((state) => (
                <div key={state} className="button-state-group">
                  <h4>{state}</h4>
                  <div className="button-examples">
                    {sizes.map((size) => (
                      <Button
                        key={`${variant}-${state}-${size}`}
                        label={`${variant} ${size}`}
                        variant={variant}
                        state={state}
                        size={size}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

