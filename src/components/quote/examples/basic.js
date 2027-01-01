/*
Basic quote.

Use `Quote` for highlighted passages with an optional attribution and source.
*/
import React from 'react';
import Quote from '../quote';

export default function Basic() {
  return (
    <Quote attribution="Jane Doe" source="Mapping Handbook">
      Maps are models of the world: they select, simplify, and organize
      information so people can make decisions.
    </Quote>
  );
}
