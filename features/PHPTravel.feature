Feature: PHP Travel Flight Search

@signup
Scenario Outline: Register New User

Given User opens the PHP Travels application
When User clicks on Signup menu
And User enters First Name "<FirstName>"
And User enters Last Name "<LastName>"
And User enters Email "<Email>"
And User enters Password "<Password>"
And User enters Confirm Password "<ConfirmPassword>"
And User enters Security Answer
And User clicks i Agree checkbox
And User clicks Signup button
Then User should register successfully

Examples:
| FirstName | LastName | Email             | Password | ConfirmPassword |
| Ajay      | Kumar    | ajay124@gmail.com | Test@123 | Test@123 |


@flight
Scenario Outline: Search One Way Flight

    Given User launches the PHP Travels Flight page
    #When User logs into the application with "<Email>" and "<Password>"
    And User selects trip
    And User selects origin as "<Origin>"
    And User selects destination as "<Destination>"
    And User selects departure date "<DepartureDate>"
    And User selects <Adults> adults
    And User clicks Search button
    Then Flight search results should be displayed

Examples:
|Email            |Password |Origin                     | Destination              | DepartureDate | Adults |
|ajay123@gmail.com|Test@123 |Mumbai, Maharashtra, India | Pune, Maharashtra, India | 25-July-2026    | 2       |