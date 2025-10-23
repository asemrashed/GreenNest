import React from 'react';
import ContextProvider from './contextProvider';

const AuthProvider = ({children}) => {
    const user = {name:'asem'}
    const data = {
        user
    }
    return (
        <ContextProvider value={data}>
            {children}
        </ContextProvider>
    );
};

export default AuthProvider;

