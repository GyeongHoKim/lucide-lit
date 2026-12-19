/// <reference types="mocha" />

import { html } from 'lit';
import { assert, fixture } from '@open-wc/testing';

import CircleAlert from '../src/icons/circle-alert';
import CircleExclamationPoint from '../src/icons/circle-exclamation-point';
import * as icons from '../src/icons/index';
import type { Icon } from '../src/Icon';

const svgPaths = (el: Element) =>
  Array.from(el.shadowRoot?.querySelectorAll('svg > *') ?? []).map((node) => node.outerHTML);

describe('lucide-lit renamed icon aliases', () => {
  it('keeps registering the old tag for a renamed icon', () => {
    assert.strictEqual(customElements.get('lucide-circle-alert'), CircleAlert);
    assert.strictEqual(
      customElements.get('lucide-circle-exclamation-point'),
      CircleExclamationPoint,
    );
  });

  it('renders the same SVG for the old and new tag', async () => {
    const oldEl = await fixture<Icon & HTMLElement>(html`<lucide-circle-alert></lucide-circle-alert>`);
    const newEl = await fixture<Icon & HTMLElement>(
      html`<lucide-circle-exclamation-point></lucide-circle-exclamation-point>`,
    );
    assert.isAbove(svgPaths(newEl).length, 0);
    assert.deepEqual(svgPaths(oldEl), svgPaths(newEl));
  });

  it('keeps the old export name on the main entry', () => {
    assert.strictEqual(icons.CircleAlert, CircleAlert);
    assert.strictEqual(icons.CircleExclamationPoint, CircleExclamationPoint);
    assert.strictEqual(CircleAlert.name, 'CircleAlert');
  });
});
