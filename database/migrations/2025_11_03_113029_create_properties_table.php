<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
{
    Schema::create('properties', function (Blueprint $table) {
        $table->id();
        $table->string('title');
        $table->decimal('price', 15, 2);
        $table->string('location');
        $table->string('area');
        $table->integer('bedrooms');
        $table->integer('bathrooms');
        $table->string('image')->nullable();
        $table->boolean('is_featured')->default(false);
        $table->timestamps();
    });
}


    public function down()
    {
        Schema::dropIfExists('properties');
    }
};
