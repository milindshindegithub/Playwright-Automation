import {faker} from '@faker-js/faker';

export default class FakerUtils 
{

    static getFirstName()
    {
        return faker.person.firstName();
    }

    static getLastName()
    {
        return faker.person.lastName();
    }

    static getFullName()
    {
        return faker.person.fullName();
    }

    static getEmail()
    {
        return faker.internet.email();
    }
    static getUsername()
    {
        return faker.internet.username();
    }

    static getPassword()
    {
        return faker.internet.password();
    }

    static getDomainName()
    {
        return faker.internet.domainName();
    }

    static getStreetAddress()
    {
        return faker.location.streetAddress();
    }

    static getCity()
    {
        return faker.location.city();
    }

    static getState()
    {
        return faker.location.state();
    }

    static getCountry()
    {
        return faker.location.country();
    }

    static getZipcode()
    {
        return faker.location.zipCode();
    }
    
    static getMobileNumber()
    {
        return faker.number.bigInt({min : 80808000, max : 9999999999});
    }


}