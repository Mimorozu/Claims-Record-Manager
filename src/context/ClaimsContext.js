import { createContext, useState, useContext } from 'react'; // CREATEcONTEXT IS A DATA RADIO STATION
import initialClaims from '../data/claims';

//========== THIS PAGE BROOADCASTS DATA LIKE A RADIO STATION  TO ALL THE PAGE ONCE THEY ARE WRAPPED =====================

// A CONTEXT OBJECT (RADIO STATION) 
const ClaimsContext = createContext();

// the provider - holds the data and broadcasts it
export function ClaimsProvider({ children }) {

  const [claims, setClaims] = useState(initialClaims); // OBJECT FOR DATA STARTING WITH FAKE DATA FILE

  // FUCTION  TO ADD A NEW CLAIM TO THE ARRAY WITH A SPREAD OPERATOR TO CREATE A NEW ARRAY SO REACT KNOWS SOMETHING HAS CHANGED 
  function addClaim(newClaim) {
    setClaims(prev => [...prev, newClaim]);
  }

  // FUNTION TO EDIT A CLAIM BY LOOPING THROUGH USING ID
  function updateClaim(updatedClaim) {
    setClaims(prev =>
      prev.map(c => c.id === updatedClaim.id ? updatedClaim : c)
    );
  }

  //FUNCTION TO ADD NOTES TO A SPECIFIC CLAIM
  function addNote(claimId, noteText) {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    const newNote = {
      id: Date.now(),
      author: user.name,
      timestamp: new Date().toISOString(),
      text: noteText,
    };
    // loops through all claims, finds matching ID claim and adds new note to the 'notes' array.
    setClaims(prev =>
      prev.map(c =>
        c.id === claimId
          ? { ...c, notes: [...c.notes, newNote] }
          : c
      )
    );
  }


  //BROADCASTING THE DATA WITH THE BUILT-IN PROVIDER COMPONENT 
  // BROADCASTING THREE THINGS : CLAIMS ARRAY, ADDCLAIM FUNCTION AND UPDATE FUNCTION TO ALL APP COMPONENTS ONCE WRAPPED
  return (
    <ClaimsContext.Provider value={{ claims, addClaim, updateClaim, addNote }}>
      {children}
    </ClaimsContext.Provider>
  );

}

// A HOOK THAT ALLOWS COMPONENT CALLS TO GET THE BROADCASTED DATA 
// NOW WE CAN ADD ' const { claims, addClaim, updateClaim } = useClaims(); TO ALL OUR COMPONENTS TO USE THIS DATA
export function useClaims() {
  return useContext(ClaimsContext);
}