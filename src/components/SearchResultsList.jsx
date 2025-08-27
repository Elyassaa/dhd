import React from 'react'
import { SearchResult } from './SearchResult';

export const SearchResultsList = ({results, onSelect}) => {
  return (
    <div className='results-list'>
        {results.map((r) => (
        <SearchResult key={r.id} result={r} onSelect={onSelect} />
      ))}
    </div>
  )
}
