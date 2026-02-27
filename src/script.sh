curl -X POST -i http://localhost:3000/users \
    -H "Content-Type: application/json" -d ' 
    { "name": "joao",                  
      "phone": "0987655",              
      "email": "joao@gmail.com"
    }'


curl -X PUT -i http://localhost:3000/users/0987655 \
    -H "Content-Type: application/json" -d ' 
    { "name": "gabriel",                  
      "phone": "0987655",              
      "email": "joao@gmail.com"
    }'

curl -X DELETE -i http://localhost:3000/users/0987655

curl -i http://localhost:3000/users