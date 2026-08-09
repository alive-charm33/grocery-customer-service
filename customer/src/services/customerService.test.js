const CustomerService = require('./customerService');
const CustomerRepository = require('../database/repository/CustomerRepository');
const { GenerateSalt, GeneratePassword, ValidatePassword, GenerateSignature } = require('../utils');

jest.mock('../database/repository/CustomerRepository');
jest.mock('../utils', () => ({
    GenerateSalt: jest.fn(),
    GeneratePassword: jest.fn(),
    ValidatePassword: jest.fn(),
    GenerateSignature: jest.fn()
}));

describe('CustomerService Unit Tests', () => {
    let service;
    let mockRepositoryInstance;

    beforeEach(() => {
        jest.clearAllMocks();
        service = new CustomerService();
        mockRepositoryInstance = CustomerRepository.mock.instances[0];
    });

    describe('SignUp', () => {
        test('Should successfully sign up a user', async () => {
            const userInputs = { email: 'test@test.com', password: 'password', phone: '123' };
            
            mockRepositoryInstance.FindCustomer.mockResolvedValue(null);
            GenerateSalt.mockResolvedValue('salt');
            GeneratePassword.mockResolvedValue('hashedPassword');
            
            mockRepositoryInstance.CreateCustomer.mockResolvedValue({
                _id: 'userid123',
                email: 'test@test.com'
            });
            
            GenerateSignature.mockResolvedValue('tokensignature');

            const result = await service.SignUp(userInputs);

            expect(mockRepositoryInstance.FindCustomer).toHaveBeenCalledWith({ email: 'test@test.com' });
            expect(GenerateSalt).toHaveBeenCalled();
            expect(GeneratePassword).toHaveBeenCalledWith('password', 'salt');
            expect(mockRepositoryInstance.CreateCustomer).toHaveBeenCalledWith({
                email: 'test@test.com',
                password: 'hashedPassword',
                phone: '123',
                salt: 'salt'
            });
            expect(GenerateSignature).toHaveBeenCalledWith({ email: 'test@test.com', _id: 'userid123' });
            expect(result).toEqual({ id: 'userid123', token: 'tokensignature' });
        });

        test('Should throw error if user already exists', async () => {
            const userInputs = { email: 'existing@test.com', password: 'password', phone: '123' };
            mockRepositoryInstance.FindCustomer.mockResolvedValue({ email: 'existing@test.com' });

            await expect(service.SignUp(userInputs)).rejects.toThrow('A customer with this email already exists');
        });
    });

    describe('SignIn', () => {
        test('Should sign in successfully with correct credentials', async () => {
            const userInputs = { email: 'test@test.com', password: 'password' };
            
            mockRepositoryInstance.FindCustomer.mockResolvedValue({
                _id: 'userid123',
                email: 'test@test.com',
                password: 'hashedPassword',
                salt: 'salt'
            });
            
            ValidatePassword.mockResolvedValue(true);
            GenerateSignature.mockResolvedValue('tokensignature');

            const result = await service.SignIn(userInputs);

            expect(mockRepositoryInstance.FindCustomer).toHaveBeenCalledWith({ email: 'test@test.com' });
            expect(ValidatePassword).toHaveBeenCalledWith('password', 'hashedPassword', 'salt');
            expect(result).toEqual({ id: 'userid123', token: 'tokensignature' });
        });

        test('Should throw error for incorrect password', async () => {
            const userInputs = { email: 'test@test.com', password: 'wrong' };
            
            mockRepositoryInstance.FindCustomer.mockResolvedValue({
                _id: 'userid123',
                email: 'test@test.com',
                password: 'hashedPassword',
                salt: 'salt'
            });
            
            ValidatePassword.mockResolvedValue(false);

            await expect(service.SignIn(userInputs)).rejects.toThrow('Invalid email or password');
        });
    });
});
