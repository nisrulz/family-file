/**
 * Section order.
 *
 * The array order is the page order and the numbering in the contents rail.
 * To add a section, create a file next to this one and put it in the list.
 */

import { basics } from './basics.js';
import { medical, contacts, home } from './health.js';
import { banks, pension, insurance, investments, property, loans } from './money.js';
import { legal, identity } from './legal.js';
import { digital, routine, wishes, abroad, locations } from './life.js';
import { review, other } from './review.js';

export const SECTIONS = [
  basics,
  medical,
  contacts,
  home,
  banks,
  pension,
  insurance,
  investments,
  property,
  loans,
  legal,
  identity,
  digital,
  routine,
  wishes,
  abroad,
  locations,
  review,
  other
];
